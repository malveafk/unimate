-- Migration 20261201100300 — delete technical data when it is no longer needed
--
-- Run after 20261201100200_rate_limits.sql.
--
-- Why this file exists.
--
-- The privacy policy says technical logs "are kept only as long as needed for
-- security and abuse prevention, and are then deleted". Nothing deleted them:
-- in December 2026 `logs` still held every sign-in since June, each with the
-- visitor's IP address, and `message_quota` kept one row per anonymous IP that
-- had ever sent a chat message. A promise in the policy with no mechanism
-- behind it is a liability, so this file adds the mechanism.
--
-- What is deleted, and when:
--
--   logs            rows older than 90 days. Long enough to look back at an
--                   abuse pattern or a disputed sign-in, short enough that the
--                   table never becomes a history of who logged in from where.
--   message_quota   rows not touched for 30 days and not Premium. The daily
--                   counter restarts every day, so an old row carries no
--                   information: only an identifier (a user id, or an IP for
--                   anonymous visitors). Premium rows are kept, because the
--                   flag itself is the data.
--   rate_limits     windows that closed more than 2 days ago (no window is
--                   longer than a day).
--
-- The privacy policy (app/privacy/page.tsx) states the same periods. Change
-- them in both places or in neither.
--
-- How it runs. Two independent triggers, so that losing one still purges:
--
--   1. pg_cron, once a day (scheduled at the bottom of this file).
--   2. utils/log.ts calls the function after writing a log line, so the purge
--      also happens whenever somebody signs in. This needs no setup at all and
--      covers a database where pg_cron is not enabled.
--
-- The FIRST run deletes everything already past its date. Counted on
-- 1 December 2026: 28 of the 33 rows of `logs` (everything before September)
-- and 2 of the 4 rows of `message_quota`.
--
-- Safe to run more than once.

create or replace function public.purge_technical_data(
  p_log_days int default 90,
  p_quota_days int default 30
)
returns table (logs_deleted bigint, quota_rows_deleted bigint, rate_limit_rows_deleted bigint)
as $$
declare
  n_logs bigint := 0;
  n_quota bigint := 0;
  n_rate bigint := 0;
begin
  -- A typo here would empty the tables, so refuse anything shorter than a week.
  if p_log_days < 7 or p_quota_days < 7 then
    raise exception 'purge_technical_data: retention shorter than 7 days is refused (got % and %)', p_log_days, p_quota_days;
  end if;

  delete from public.logs
   where created_at < now() - make_interval(days => p_log_days);
  get diagnostics n_logs = row_count;

  delete from public.message_quota
   where is_premium = false
     and updated_at < now() - make_interval(days => p_quota_days);
  get diagnostics n_quota = row_count;

  -- Created by the previous migration; guarded so this function still works on
  -- a database that has not received it.
  if to_regclass('public.rate_limits') is not null then
    execute 'delete from public.rate_limits where window_start < now() - interval ''2 days''';
    get diagnostics n_rate = row_count;
  end if;

  return query select n_logs, n_quota, n_rate;
end;
$$ language plpgsql security definer set search_path = public;

-- It deletes rows, so only the server may call it.
revoke execute on function public.purge_technical_data(int, int) from public, anon, authenticated;
grant execute on function public.purge_technical_data(int, int) to service_role;

-- ── Daily schedule ───────────────────────────────────────────────────────────
-- Never fails the migration: if pg_cron cannot be enabled from SQL on this
-- project, the notice says so and trigger 2 above still does the job. To add
-- the schedule later, enable pg_cron from Dashboard > Database > Extensions
-- and run this file again.
do $$
begin
  begin
    create extension if not exists pg_cron;
  exception when others then
    raise notice 'pg_cron could not be enabled from SQL (%). The purge still runs on every sign-in.', sqlerrm;
  end;

  if exists (select 1 from pg_extension where extname = 'pg_cron') then
    -- Scheduling under an existing name replaces that job, so re-running this
    -- file does not create a second one. 03:17 UTC: a quiet hour, off the
    -- round minute that every other scheduled job on the internet uses.
    perform cron.schedule('purge-technical-data', '17 3 * * *', 'select public.purge_technical_data()');
  end if;
end $$;

insert into public.applied_migrations (version, name)
values ('20261201100300', 'technical_data_retention')
on conflict (version) do nothing;

-- ── Check, after running (SQL Editor) ────────────────────────────────────────
--
--   -- the schedule: one row, active = true (no row = pg_cron is not enabled)
--   select jobname, schedule, active from cron.job where jobname = 'purge-technical-data';
--
--   -- run it once by hand and see what it removed
--   select * from public.purge_technical_data();
--
--   -- nothing older than 90 days is left
--   select count(*) from public.logs where created_at < now() - interval '90 days';
