-- Migration 20261201100400 — stop keeping a browsing history nobody uses
--
-- IRREVERSIBLE: this deletes the table `user_activity` and every row in it
-- (135 rows on 1 December 2026). Nothing here keeps a copy.
--
-- Why this file exists.
--
-- `user_activity` (supabase/user_activity.sql) recorded which universities each
-- signed-in student opened and which ones they compared. It was built as the
-- foundation of a "chatbot memory" that was never written: the December 2026
-- audit found two places that wrote to the table and none that read it.
--
-- Personal data collected for a purpose that does not exist cannot be justified
-- under the GDPR (data minimisation, art. 5(1)(c)), and it was not described in
-- the privacy policy either. The decision (Nicolo, 1 December 2026) was to stop
-- collecting it rather than to document it. The code that wrote to the table
-- (utils/activity.ts and its two callers) is removed in the same change.
--
-- When to run it: after the version of the site without that code is live.
-- Running it earlier is harmless, though: the old code treats a failed write as
-- best-effort and only logs it to the browser console.
--
-- If a real chatbot memory is built one day, it starts from a new table, a
-- stated purpose and a line in the privacy policy, not from this one.
--
-- Safe to run more than once.

drop table if exists public.user_activity;

insert into public.applied_migrations (version, name)
values ('20261201100400', 'drop_user_activity')
on conflict (version) do nothing;

-- ── Check, after running (SQL Editor) ────────────────────────────────────────
--
--   -- must return no rows
--   select table_name from information_schema.tables
--    where table_schema = 'public' and table_name = 'user_activity';
