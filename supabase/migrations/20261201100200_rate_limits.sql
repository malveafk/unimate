-- Migration 20261201100200 — a rate limiter that survives serverless
--
-- Run 20261201100000_track_applied_migrations.sql first.
--
-- Why this file exists.
--
-- The December 2026 audit found POST /api/log open to anyone: no login, no
-- limit, every call one more row in `logs`. The obvious fix, a counter kept in
-- the memory of the server (what app/api/chat/route.ts does with a Map), does
-- not work on Vercel: every serverless instance has its own memory and
-- instances come and go, so each one starts counting from zero. The count has
-- to live where all instances see the same number, and that place is the
-- database.
--
-- What it creates.
--
--   rate_limits           one row per key, e.g. 'log:203.0.113.7'
--   consume_rate_limit    counts one request against a key and answers
--                         "still within the limit?"
--
-- The counter is a FIXED WINDOW: the window opens with the first request and
-- lasts p_window_seconds; the first request after it has expired opens a new
-- one. Refused requests are counted too but never move window_start, so
-- hammering the endpoint does not extend the block. The price of a fixed
-- window is the boundary: up to 2 x p_max requests can pass in a short time
-- across two consecutive windows. That is acceptable for what this protects
-- (a log table), and it keeps the whole thing one statement.
--
-- Who uses it: utils/rateLimit.ts, called by app/api/log/route.ts. Both run on
-- the server with the service role. Nothing in the browser touches the table
-- or the function, and the REVOKEs below make sure nothing can: a function is
-- executable by PUBLIC by default, which is exactly how consume_message_quota
-- ended up callable with the anon key (see 20261201100100).
--
-- Safe to run more than once.

begin;

create table if not exists public.rate_limits (
  -- What is being limited. The caller puts a prefix in front so that several
  -- limiters can share the table without sharing a counter.
  key text primary key,
  -- When the current window opened.
  window_start timestamptz not null default now(),
  -- Requests seen in the current window, the refused ones included.
  count int not null default 0
);

-- Readable and writable by the service role only (RLS on, no policies), the
-- same arrangement as `logs` and `message_quota`. The REVOKE removes the
-- dependence on that single switch.
alter table public.rate_limits enable row level security;
revoke all on table public.rate_limits from public, anon, authenticated;

-- Count one request and report whether it is allowed.
-- The upsert with ON CONFLICT runs as a single statement, so concurrent
-- requests for the same key cannot race past the limit: the second one waits
-- for the row and then increments what the first one wrote.
-- Returns true while the key is within p_max, false from request p_max + 1 on.
-- Parameters are prefixed with p_ so they never collide with column names
-- (a same-named param would make `on conflict (key)` ambiguous).
create or replace function public.consume_rate_limit(p_key text, p_max int, p_window_seconds int)
returns boolean as $$
declare
  new_count int;
begin
  -- A missing or non-positive argument is a bug in the caller, not a visitor
  -- over the limit. Raise, so the caller sees an error (and fails closed)
  -- instead of a quiet true or false that would look like a real answer.
  if p_key is null or p_max is null or p_window_seconds is null
     or p_max < 1 or p_window_seconds < 1 then
    raise exception 'consume_rate_limit: p_key, p_max and p_window_seconds are required, the last two must be at least 1';
  end if;

  insert into public.rate_limits as r (key, window_start, count)
    values (p_key, now(), 1)
  on conflict (key) do update
    -- Window expired → open a new one and restart at 1; otherwise increment.
    -- Both CASEs read the row as it was BEFORE this update, so they always
    -- take the same branch.
    set count = case
          when r.window_start <= now() - make_interval(secs => p_window_seconds) then 1
          else r.count + 1
        end,
        window_start = case
          when r.window_start <= now() - make_interval(secs => p_window_seconds) then now()
          else r.window_start
        end
  returning r.count into new_count;

  return new_count <= p_max;
end;
$$ language plpgsql security definer set search_path = public;

revoke execute on function public.consume_rate_limit(text, int, int) from public, anon, authenticated;
grant execute on function public.consume_rate_limit(text, int, int) to service_role;

insert into public.applied_migrations (version, name)
values ('20261201100200', 'rate_limits')
on conflict (version) do nothing;

commit;

-- ── Check, after running (SQL Editor) ────────────────────────────────────────
--
--   -- must be true
--   select relrowsecurity from pg_class
--    where relnamespace = 'public'::regnamespace and relname = 'rate_limits';
--
--   -- must return no rows
--   select policyname from pg_policies where schemaname = 'public' and tablename = 'rate_limits';
--
--   -- must be false, false, false, false
--   select has_table_privilege('anon',          'public.rate_limits', 'select'),
--          has_table_privilege('anon',          'public.rate_limits', 'insert'),
--          has_table_privilege('authenticated', 'public.rate_limits', 'select'),
--          has_table_privilege('authenticated', 'public.rate_limits', 'insert');
--
--   -- must be false, false, true
--   select has_function_privilege('anon',          'public.consume_rate_limit(text, int, int)', 'execute'),
--          has_function_privilege('authenticated', 'public.consume_rate_limit(text, int, int)', 'execute'),
--          has_function_privilege('service_role',  'public.consume_rate_limit(text, int, int)', 'execute');
--
--   -- Behaviour. Must end with "Success. No rows returned"; any error is a
--   -- failed check. It cleans up after itself, and an error rolls everything
--   -- back, so no test row is left behind either way.
--   do $$
--   declare
--     got boolean;
--   begin
--     delete from public.rate_limits where key = 'migration-test';
--
--     got := public.consume_rate_limit('migration-test', 2, 60);
--     if got is distinct from true then raise exception 'call 1: expected true, got %', got; end if;
--     got := public.consume_rate_limit('migration-test', 2, 60);
--     if got is distinct from true then raise exception 'call 2: expected true, got %', got; end if;
--     got := public.consume_rate_limit('migration-test', 2, 60);
--     if got is distinct from false then raise exception 'call 3: expected false, got %', got; end if;
--
--     -- now() does not move inside one transaction, so the expiry is simulated
--     -- by moving the window into the past.
--     update public.rate_limits set window_start = now() - interval '61 seconds'
--      where key = 'migration-test';
--     got := public.consume_rate_limit('migration-test', 2, 60);
--     if got is distinct from true then raise exception 'first call after expiry: expected true, got %', got; end if;
--     if (select r.count from public.rate_limits r where r.key = 'migration-test') <> 1 then
--       raise exception 'after expiry the count must restart at 1';
--     end if;
--
--     delete from public.rate_limits where key = 'migration-test';
--   end $$;
--
-- From outside, with no access to the database:  npm run audit:live
-- (scripts/audit/live-access.mjs) must report that the anon key may not call
-- consume_rate_limit.
