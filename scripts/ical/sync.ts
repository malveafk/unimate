// Run the calendar sync by hand (utils/icalSync.ts), the same one the daily
// job runs. By default a DRY RUN: it reads every linked calendar and prints,
// for each listing whose dates would change, the dates now and after. Nothing
// is written.
//
// Run:   npx tsx scripts/ical/sync.ts                dry run
//        npx tsx scripts/ical/sync.ts --limit 30     dry run on the first 30 only
//        npx tsx scripts/ical/sync.ts --apply        writes, exactly as the daily job does
//
// It reads the calendars slowly on purpose (see "gentle" in utils/icalSync.ts):
// a full dry run of Place to Stay takes minutes. Don't run it in a loop.
//
// Needs NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local,
// and supabase/migrations/20261210150000_housing_ical_sync.sql on the database.

import { createClient } from "@supabase/supabase-js";
import { config as loadEnv } from "dotenv";
import ws from "ws";
import { runIcalSync, MIN_FREE_DAYS, HORIZON_DAYS } from "../../utils/icalSync";

loadEnv({ path: ".env.local", quiet: true });
loadEnv({ quiet: true });

async function main() {
  const apply = process.argv.includes("--apply");
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Missing env: set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local.");
  const supabase = createClient(url, key, { auth: { persistSession: false }, realtime: { transport: ws as never } });

  console.log(`Calendar sync — ${apply ? "APPLY" : "DRY RUN (nothing is written)"}`);
  console.log(`Rule: available from the first free stretch of ${MIN_FREE_DAYS}+ days; hidden if none within ${HORIZON_DAYS} days.\n`);
  const started = Date.now();
  const at = process.argv.indexOf("--limit");
  const limit = at > 0 ? Number(process.argv[at + 1]) || undefined : undefined;
  const r = await runIcalSync(supabase, { apply, limit, budgetMs: 15 * 60_000 });

  const show = (d: string | null) => d ?? "—";
  for (const c of r.changes) {
    const b = c.before, a = c.after;
    console.log(
      `${c.title.slice(0, 60).padEnd(60)}  from ${show(b.from)} → ${show(a.from)}  until ${show(b.to)} → ${show(a.to)}` +
        (b.active !== a.active ? `  ${b.active ? "live" : "hidden"} → ${a.active ? "live" : "hidden"}` : "") +
        (c.error ? `  ERROR ${c.error}` : ""),
    );
  }
  console.log(
    `\nChecked ${r.checked} in ${Math.round((Date.now() - started) / 1000)} s: ${r.changed} would change, ${r.unchanged} unchanged, ` +
      `${r.failed} unreadable, ${r.hidden} to hide, ${r.shownAgain} to show again.`,
  );
  if (r.stoppedBecause) console.log(`Stopped early (${r.stoppedBecause}): ${r.notReached} not read, they go first next time.`);
  if (!apply) console.log("Dry run: nothing written. Re-run with --apply to write.");
}

main().catch(e => { console.error(e instanceof Error ? e.message : e); process.exit(1); });
