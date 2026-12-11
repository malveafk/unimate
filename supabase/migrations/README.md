# Database migrations

Every change to the Supabase database is a numbered SQL file in this folder.
The files in `supabase/*.sql` one level up are the history from before
December 2026: they describe how the database was built, but nothing records
which of them were run, so they are kept as reference and not edited any more.

## The rule

A change to the database exists only when it is a file here. No change is made
from the dashboard alone.

## Adding one

1. Create `supabase/migrations/<YYYYMMDDHHMMSS>_<short_name>.sql`. The prefix is
   the time you write it, in UTC; files are applied in that order.
2. Make it safe to run twice (`if not exists`, `drop ... if exists`,
   `on conflict do nothing`).
3. Say at the top why the change is needed and who uses what it touches.
4. End it by recording itself:

   ```sql
   insert into public.applied_migrations (version, name)
   values ('<YYYYMMDDHHMMSS>', '<short_name>')
   on conflict (version) do nothing;
   ```

5. Commit the file. Open the Supabase dashboard, SQL Editor, paste the whole
   file, run it.
6. Run `npm run audit:live`. It lists the files in this folder that the live
   database has not received yet; after step 5 the list must be empty.

The file names follow the convention of the Supabase CLI
(`<timestamp>_<name>.sql`), so the folder can be handed to `supabase db push`
later without renaming anything.

## What is here

| File | What it does |
|------|--------------|
| `20261201100000_track_applied_migrations.sql` | Creates `applied_migrations`, the table step 4 writes to. Run this one first. |
| `20261201100100_lock_down_logs_and_quota.sql` | Turns row level security back on for `logs`, removes the browser roles' rights on `logs` and `message_quota`, and stops the public from calling `consume_message_quota`. |
| `20261201100200_rate_limits.sql` | Creates `rate_limits` and `consume_rate_limit`, the counter behind `utils/rateLimit.ts`. Until it is run, `POST /api/log` answers 503 and sign-ins are not logged. |
| `20261201100300_technical_data_retention.sql` | Adds `purge_technical_data` and schedules it daily: logs older than 90 days and stale quota rows are deleted, as the privacy policy says. The first run deletes what is already past its date (28 log rows on 1 December 2026). |
| `20261201100400_drop_user_activity.sql` | Drops `user_activity`, the browsing history that was written and never read. Irreversible: 135 rows on 1 December 2026. |
| `20261201100500_refund_message_quota.sql` | Adds `refund_message_quota`: a chat message that got no answer is given back to the student. |
| `20261207094500_partner_clicks.sql` | Creates `partner_clicks` and `partner_click_counts`: the clicks that send students to a housing partner (partner box, "View full listing", WhatsApp), with no data about the visitor. Until it is run, `POST /api/partner-click` answers 500 and the admin page says the counts are not available. |
| `20261210120000_housing_agencies.sql` | Creates `housing_agencies` and `my_housing_agency()`, and rewrites the listing review trigger and insert policy: a sponsored agency's edits and new listings go on the map at once, under its badge; everybody else keeps the review queue. Until it is run, the Agencies section of /admin says it is not available and the account page shows no agency tools. |
| `20261210130000_housing_listing_ical.sql` | Adds `housing_listings.ical_url`, the booking-calendar link an owner pastes into a listing. Only stored for now: nothing reads the calendars yet. Until it is run, the account page does not show the calendar field. |
| `20261210150000_housing_ical_sync.sql` | Adds `ical_synced_at`, `ical_error` and `ical_hidden` to `housing_listings`: the state of the daily calendar sync (`utils/icalSync.ts`, run by `/api/cron/ical-sync`). Until it is run, the sync refuses to write (a dry run still works) and the account page shows no last-check date. |
