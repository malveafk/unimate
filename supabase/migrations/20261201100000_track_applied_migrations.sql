-- Migration 20261201100000 — track which migrations the live database has received
--
-- Why this file exists.
--
-- Until now every schema change was a loose file in supabase/*.sql, pasted by
-- hand into the SQL Editor. Nothing recorded which files had actually been run,
-- so the repository described the INTENDED database, not the real one. The
-- December 2026 audit found the two had drifted apart: logs.sql says row level
-- security is on, while the live table was readable by anyone.
--
-- From this file on, every change is a numbered file in supabase/migrations/
-- and each file ends by writing its own version into the table created here.
-- scripts/audit/ compares the files in the repository with the rows in this
-- table, so "is the live database up to date?" becomes a question with an
-- answer instead of a matter of memory.
--
-- The table is readable and writable by the service role only (RLS on, no
-- policies), the same arrangement as `logs` and `message_quota`.
--
-- Safe to run more than once.

create table if not exists public.applied_migrations (
  -- The numeric prefix of the file name, e.g. '20261201100000'.
  version text primary key,
  -- The rest of the file name, without ".sql".
  name text not null,
  applied_at timestamptz not null default now()
);

alter table public.applied_migrations enable row level security;
revoke all on table public.applied_migrations from public, anon, authenticated;

insert into public.applied_migrations (version, name)
values ('20261201100000', 'track_applied_migrations')
on conflict (version) do nothing;
