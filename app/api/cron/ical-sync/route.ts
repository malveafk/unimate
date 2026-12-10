import { createAdminClient } from "@/utils/supabase/admin";
import { runIcalSync } from "@/utils/icalSync";

// Daily calendar sync (see utils/icalSync.ts for what it does and why).
//
// Called by Vercel Cron, as configured in vercel.json. Vercel sends the
// project's CRON_SECRET as a bearer token; anything else is refused, and so is
// every call while CRON_SECRET is not set: the route reads hundreds of
// calendars on other people's servers, so it must not be something anyone can
// trigger at will.

// Calendars can answer slowly (several seconds each on Place to Stay) and the
// sync reads them gently, two at a time: give the run room. What it doesn't
// reach in one run goes first in the next.
export const maxDuration = 300;
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }

  try {
    const report = await runIcalSync(createAdminClient(), { apply: true });
    // The summary goes to the function logs; the per-listing detail is
    // already on each row (ical_synced_at, ical_error).
    const { changes, ...totals } = report;
    console.log("ical-sync", JSON.stringify(totals), changes.filter(c => c.error).slice(0, 20).map(c => `${c.id}: ${c.error}`));
    return Response.json(totals);
  } catch (e) {
    console.error("ical-sync failed:", e instanceof Error ? e.message : e);
    return Response.json({ error: "sync failed" }, { status: 500 });
  }
}
