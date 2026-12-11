// Calendar sync: turns each listing's booking calendar (iCal) into its dates.
// ---------------------------------------------------------------------------
// WHY: nothing is booked on 4UNI. A student who wants a room books it on the
// owner's own site, so the owner's booking calendar is where availability
// lives. Owners paste the calendar's link on each listing (ical_url); this
// reads those calendars and copies what they say onto the listing, so the
// owner never has to retype a date here.
//
// PATTERN: a one-way mirror. The calendar is the source, the listing is the
// copy; nothing is ever written back. Each run reads every linked calendar,
// works out "free from ... until ..." and writes only what changed.
//
// THE RULE (deciding what "available" means):
//   - The calendar lists busy periods. Overlapping or touching ones are merged.
//   - Starting from today, the room is available from the first day of a free
//     stretch of at least MIN_FREE_DAYS. A shorter gap between two bookings is
//     not a place a student can move into, so it is skipped.
//   - If that free stretch ends with a later booking, available_to is the last
//     free day; if nothing follows, available_to is empty.
//   - If there is no such stretch within HORIZON_DAYS, the listing is hidden
//     (is_active = false) and marked ical_hidden, so the next run can show it
//     again when the calendar frees up. A listing the owner hid by hand
//     (ical_hidden false) is never shown again by the sync.
//   - A calendar that can't be read changes nothing on the listing: the error
//     is recorded in ical_error and shown to the owner.
//
// GENTLE ON THE OWNER'S SERVER: owners' sites can be small. On 10 Dec 2026
// Place to Stay's hosting answered "508 Resource Limit Is Reached" after about
// fifty calendars read one after the other. So a run reads two calendars at a
// time with a pause between requests, stops when its time budget is spent, and
// stops at once when a server says it is overloaded (429, 503, 508). Listings
// are read oldest-checked first, so the next run picks up where this one
// stopped: every calendar is still read, over several runs if needed.
//
// Used by app/api/cron/ical-sync/route.ts (daily, writes) and by
// scripts/ical/sync.ts (by hand, dry run by default).
// ---------------------------------------------------------------------------

import type { SupabaseClient } from "@supabase/supabase-js";

export const MIN_FREE_DAYS = 30;
export const HORIZON_DAYS = 548; // about 18 months
const FETCH_TIMEOUT_MS = 20_000;
const CONCURRENCY = 2;
const PAUSE_MS = 1_500; // between two requests of the same worker
const DEFAULT_BUDGET_MS = 240_000; // the cron route may run 300 s
const OVERLOADED = new Set([429, 503, 508]);
const MAX_CALENDAR_BYTES = 2 * 1024 * 1024;

export type BusyPeriod = { start: string; end: string }; // yyyy-mm-dd, end exclusive (iCal DTEND)

export type Availability =
  | { kind: "free"; from: string; to: string | null }
  | { kind: "booked" }; // no free stretch within the horizon

// ── Dates as plain yyyy-mm-dd strings, in UTC ───────────────────────────────

function addDays(day: string, n: number): string {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

function daysBetween(a: string, b: string): number {
  return Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86_400_000);
}

export function todayUTC(now = new Date()): string {
  return now.toISOString().slice(0, 10);
}

// ── Reading a calendar ───────────────────────────────────────────────────────

/**
 * The busy periods of an iCal file. Reads DTSTART/DTEND of each VEVENT, in
 * both the all-day form (`DTSTART;VALUE=DATE:20261210`) and the timed form
 * (`DTSTART:20261210T140000Z`, of which only the day is kept). An event with
 * no DTEND lasts one day, as the iCal standard says for all-day events.
 * Cancelled events (STATUS:CANCELLED) are ignored.
 *
 * Throws when the text is not a calendar at all, so that an error page served
 * with status 200 is not mistaken for an empty calendar ("free from today").
 */
export function parseIcal(text: string): BusyPeriod[] {
  // Long lines are folded: a line break followed by a space continues the line.
  const unfolded = text.replace(/\r?\n[ \t]/g, "");
  if (!/BEGIN:VCALENDAR/i.test(unfolded)) throw new Error("not an iCal calendar");

  const periods: BusyPeriod[] = [];
  for (const block of unfolded.match(/BEGIN:VEVENT[\s\S]*?END:VEVENT/gi) ?? []) {
    if (/^STATUS:CANCELLED/im.test(block)) continue;
    const start = block.match(/^DTSTART[^:\r\n]*:(\d{4})(\d{2})(\d{2})/im);
    if (!start) continue;
    const end = block.match(/^DTEND[^:\r\n]*:(\d{4})(\d{2})(\d{2})(T\d{4,6}Z?)?/im);
    const s = `${start[1]}-${start[2]}-${start[3]}`;
    let e = end ? `${end[1]}-${end[2]}-${end[3]}` : addDays(s, 1);
    // A timed end (e.g. check-out at 11:00) still occupies that day's morning,
    // but the room is free that day: keep the day as the exclusive end. An end
    // on or before the start is a one-day event.
    if (e <= s) e = addDays(s, 1);
    periods.push({ start: s, end: e });
  }
  return periods;
}

/** Applies THE RULE above to a calendar's busy periods. */
export function availabilityFrom(periods: BusyPeriod[], today: string): Availability {
  const horizon = addDays(today, HORIZON_DAYS);
  // Only what is still ahead matters; merge overlapping and touching periods.
  const busy = periods
    .filter(p => p.end > today)
    .map(p => ({ start: p.start < today ? today : p.start, end: p.end }))
    .sort((a, b) => a.start.localeCompare(b.start));
  const merged: BusyPeriod[] = [];
  for (const p of busy) {
    const last = merged[merged.length - 1];
    if (last && p.start <= last.end) {
      if (p.end > last.end) last.end = p.end;
    } else merged.push({ ...p });
  }

  // Walk the free gaps: [cursor, next busy start).
  let cursor = today;
  for (let i = 0; i <= merged.length; i++) {
    if (cursor >= horizon) break;
    const next = merged[i];
    const gapEnd = next ? next.start : null; // exclusive
    if (!gapEnd || daysBetween(cursor, gapEnd) >= MIN_FREE_DAYS) {
      return { kind: "free", from: cursor, to: gapEnd ? addDays(gapEnd, -1) : null };
    }
    if (next.end > cursor) cursor = next.end;
  }
  return { kind: "booked" };
}

/** A server that says it is overloaded: the run stops instead of insisting. */
class OverloadedError extends Error {}

async function fetchCalendar(url: string): Promise<string> {
  // webcal:// is https:// under another name; the account page already stores
  // it as https, this is for anything written another way.
  const res = await fetch(url.replace(/^webcals?:\/\//i, "https://"), {
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    headers: { "user-agent": "4UNI-calendar-sync/1.0 (+https://www.4uni.online)" },
    redirect: "follow",
  });
  if (OVERLOADED.has(res.status)) throw new OverloadedError(`the calendar server is busy (${res.status})`);
  if (!res.ok) throw new Error(`the calendar answered ${res.status}`);
  const text = await res.text();
  if (text.length > MAX_CALENDAR_BYTES) throw new Error("the calendar is too large");
  return text;
}

// ── One run over every linked listing ────────────────────────────────────────

type ListingRow = {
  id: string;
  title: string;
  ical_url: string;
  available_from: string | null;
  available_to: string | null;
  is_active: boolean;
  ical_hidden: boolean;
  ical_error: string | null;
};

export type SyncChange = {
  id: string;
  title: string;
  before: { from: string | null; to: string | null; active: boolean };
  after: { from: string | null; to: string | null; active: boolean };
  error: string | null;
};

export type SyncReport = {
  checked: number;
  changed: number;
  unchanged: number;
  failed: number;
  hidden: number;
  shownAgain: number;
  // Listings left for the next run: the time budget ran out, or a server said
  // it was overloaded (`stoppedBecause`).
  notReached: number;
  stoppedBecause: string | null;
  changes: SyncChange[];
};

/** Runs `work` on the items, `size` at a time, until done or `shouldStop()`. */
async function inPool<T>(items: T[], size: number, shouldStop: () => boolean, work: (item: T) => Promise<void>) {
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(size, items.length) }, async () => {
    while (next < items.length && !shouldStop()) {
      await work(items[next++]);
      if (!shouldStop()) await new Promise(r => setTimeout(r, PAUSE_MS));
    }
  }));
}

/**
 * Reads every linked calendar and works out each listing's dates. With
 * `apply`, writes the changes (service-role client: the sync is not the
 * owner, and must not send an owner's listing to the review queue).
 */
export async function runIcalSync(
  supabase: SupabaseClient,
  { apply, today = todayUTC(), budgetMs = DEFAULT_BUDGET_MS, limit }: { apply: boolean; today?: string; budgetMs?: number; limit?: number },
): Promise<SyncReport> {
  const started = Date.now();
  const base = "id, title, ical_url, available_from, available_to, is_active";
  const readAll = async (columns: string, oldestFirst: boolean) => {
    const rows: ListingRow[] = [];
    for (let from = 0; ; from += 1000) {
      let query = supabase
        .from("housing_listings")
        .select(columns)
        .not("ical_url", "is", null)
        .neq("status", "rejected");
      // Never-checked first, then the longest ago: a run that stops early
      // leaves the rest at the front of the queue for the next one.
      if (oldestFirst) query = query.order("ical_synced_at", { ascending: true, nullsFirst: true });
      const page = await query.order("id").range(from, from + 999);
      if (page.error) return { error: page.error, rows };
      rows.push(...(page.data as unknown as ListingRow[]));
      if (page.data.length < 1000) return { error: null, rows };
    }
  };
  let read = await readAll(`${base}, ical_hidden, ical_error`, true);
  if (read.error?.code === "42703") {
    // Before supabase/migrations/20261210150000_housing_ical_sync.sql: a dry
    // run still works (nothing hidden by the sync yet); writing does not.
    if (apply) throw new Error("run supabase/migrations/20261210150000_housing_ical_sync.sql before applying");
    read = await readAll(base, false);
    read.rows.forEach(r => { r.ical_hidden = false; r.ical_error = null; });
  }
  if (read.error) throw new Error(`could not read the listings: ${read.error.message}`);
  const rows = limit ? read.rows.slice(0, limit) : read.rows;

  const report: SyncReport = {
    checked: 0, changed: 0, unchanged: 0, failed: 0, hidden: 0, shownAgain: 0,
    notReached: 0, stoppedBecause: null, changes: [],
  };
  const checkedAt = new Date().toISOString();
  const shouldStop = () => {
    if (!report.stoppedBecause && Date.now() - started > budgetMs) report.stoppedBecause = "time budget spent";
    return report.stoppedBecause !== null;
  };

  await inPool(rows, CONCURRENCY, shouldStop, async row => {
    const before = { from: row.available_from, to: row.available_to, active: row.is_active };
    let update: Record<string, unknown>;
    let after = before;
    let error: string | null = null;

    try {
      const availability = availabilityFrom(parseIcal(await fetchCalendar(row.ical_url)), today);
      if (availability.kind === "free") {
        // Show it again only if the sync was the one that hid it.
        const active = row.ical_hidden ? true : row.is_active;
        after = { from: availability.from, to: availability.to, active };
        update = { available_from: availability.from, available_to: availability.to, is_active: active, ical_hidden: false };
        if (row.ical_hidden) report.shownAgain++;
      } else {
        // Booked for the whole horizon: hide it, unless the owner already did.
        const hiddenBySync = row.is_active || row.ical_hidden;
        after = { from: before.from, to: before.to, active: false };
        update = { is_active: false, ical_hidden: hiddenBySync };
        if (row.is_active) report.hidden++;
      }
      update.ical_error = null;
    } catch (e) {
      if (e instanceof OverloadedError) {
        // Not the owner's fault and not this listing's: leave it untouched
        // (still first in line next run) and stop asking this server.
        report.stoppedBecause = e.message;
        return;
      }
      error = e instanceof Error ? (e.name === "TimeoutError" ? "the calendar did not answer in time" : e.message) : "unknown error";
      update = { ical_error: error.slice(0, 200) };
      report.failed++;
    }
    update.ical_synced_at = checkedAt;
    report.checked++;

    const dataChanged = after.from !== before.from || after.to !== before.to || after.active !== before.active;
    if (dataChanged) {
      report.changed++;
      report.changes.push({ id: row.id, title: row.title, before, after, error });
    } else if (!error) report.unchanged++;

    if (apply) {
      const { error: writeError } = await supabase.from("housing_listings").update(update).eq("id", row.id);
      if (writeError) {
        report.failed++;
        report.changes.push({ id: row.id, title: row.title, before, after: before, error: `write failed: ${writeError.message}` });
      }
    }
  });

  report.notReached = rows.length - report.checked;
  report.changes.sort((a, b) => a.title.localeCompare(b.title));
  return report;
}
