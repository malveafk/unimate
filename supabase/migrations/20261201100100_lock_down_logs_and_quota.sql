-- Migration 20261201100100 — close `logs` and the quota function to the public
--
-- Run 20261201100000_track_applied_migrations.sql first.
--
-- What the December 2026 audit found on the live database.
--
--   1. `logs` (auth events with the visitor's IP address) could be read with
--      the public anon key: 33 rows out of 33. supabase/logs.sql turns row
--      level security on, so either that statement never reached this database
--      or a permissive policy was added afterwards from the dashboard. Either
--      way the result was the same: anyone could download the IP log.
--
--   2. `consume_message_quota(text, int)` is SECURITY DEFINER and Postgres
--      grants EXECUTE on new functions to PUBLIC by default, so it could be
--      called through /rest/v1/rpc with the anon key. It cannot lift a cap, but
--      it can burn somebody else's daily chat messages (their user id or IP is
--      enough) and fill `message_quota` with junk rows.
--
-- Who legitimately uses these, checked in the code before writing this file:
--
--   logs                    utils/log.ts (insert) and app/admin/page.tsx (read)
--   consume_message_quota   app/api/chat/route.ts
--   message_quota           app/api/me/route.ts, app/api/account/delete/route.ts
--
-- All of them run on the server with the service role, which is not affected by
-- row level security nor by the REVOKEs below. No browser code touches any of
-- the three, so nothing on the site changes behaviour.
--
-- Safe to run more than once.

begin;

-- ── logs ─────────────────────────────────────────────────────────────────────

alter table public.logs enable row level security;

-- Permissive policies are OR-ed together, so a single "allow read" policy
-- created from the dashboard would keep the table public even with RLS on.
-- `logs` is meant to have no policy at all: drop whatever is there.
do $$
declare
  p record;
begin
  for p in
    select policyname from pg_policies
     where schemaname = 'public' and tablename = 'logs'
  loop
    execute format('drop policy %I on public.logs', p.policyname);
  end loop;
end $$;

-- Belt and braces: even if RLS were switched off again by mistake, the two
-- browser roles would still have no privilege on the table.
revoke all on table public.logs from public, anon, authenticated;

-- ── message_quota ────────────────────────────────────────────────────────────
-- Already protected by RLS on the live database (verified during the audit);
-- the REVOKE only removes the dependence on that single switch.

alter table public.message_quota enable row level security;
revoke all on table public.message_quota from public, anon, authenticated;

-- ── consume_message_quota ────────────────────────────────────────────────────

revoke execute on function public.consume_message_quota(text, int) from public, anon, authenticated;
grant execute on function public.consume_message_quota(text, int) to service_role;

insert into public.applied_migrations (version, name)
values ('20261201100100', 'lock_down_logs_and_quota')
on conflict (version) do nothing;

commit;

-- ── Check, after running (SQL Editor) ────────────────────────────────────────
--
--   -- must be true for both
--   select relname, relrowsecurity from pg_class
--    where relnamespace = 'public'::regnamespace and relname in ('logs', 'message_quota');
--
--   -- must return no rows
--   select policyname from pg_policies where schemaname = 'public' and tablename = 'logs';
--
--   -- must be false, false, true
--   select has_function_privilege('anon',          'public.consume_message_quota(text, int)', 'execute'),
--          has_function_privilege('authenticated', 'public.consume_message_quota(text, int)', 'execute'),
--          has_function_privilege('service_role',  'public.consume_message_quota(text, int)', 'execute');
--
-- From outside, with no access to the database:  npm run audit:live
-- (scripts/audit/live-access.mjs) must report 0 rows of `logs` visible to anon.
