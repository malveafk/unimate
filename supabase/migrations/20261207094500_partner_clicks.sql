-- Migration 20261207094500 — count the clicks that send students to a housing partner
--
-- Why: the owners want to show each housing partner how many students 4UNI
-- sends to it. Vercel Web Analytics counts page views, but on the Hobby plan it
-- cannot count clicks (custom events are Pro only), so the site counts them
-- here.
--
-- What is stored: one row per click, with the partner, where the click
-- happened (the partner box on /housing, "View full listing" or "Chat on
-- WhatsApp" on a listing), the city and the listing id. Nothing about the
-- visitor: no IP address, no account, no browser. The rows describe the
-- listings, not the people, so they are kept without a time limit.
--
-- Who uses it, checked in the code before writing this file:
--
--   partner_clicks          app/api/partner-click/route.ts (insert, service role)
--   partner_click_counts()  app/admin/page.tsx (read, service role)
--
-- Both run on the server with the service role. No browser code reads or
-- writes the table, so it has row level security on and no policy at all.
--
-- Safe to run more than once.

begin;

create table if not exists public.partner_clicks (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  -- The key of the partner in app/data/housing-partners.ts.
  partner    text not null check (partner in ('clubhouse', 'helphousing', 'placetostay')),
  -- banner   = the partner box at the bottom of /housing
  -- listing  = "View full listing" on one of the partner's listings
  -- whatsapp = "Chat on WhatsApp" on one of the partner's listings
  placement  text not null check (placement in ('banner', 'listing', 'whatsapp')),
  city       text check (char_length(city) <= 60),
  listing_id text check (char_length(listing_id) <= 64)
);

create index if not exists partner_clicks_created_at_idx on public.partner_clicks (created_at);

alter table public.partner_clicks enable row level security;

-- No policy on purpose: only the service role, which ignores RLS, may touch it.
-- Drop any policy that a dashboard click may have added.
do $$
declare
  p record;
begin
  for p in
    select policyname from pg_policies
     where schemaname = 'public' and tablename = 'partner_clicks'
  loop
    execute format('drop policy %I on public.partner_clicks', p.policyname);
  end loop;
end $$;

revoke all on public.partner_clicks from anon, authenticated;

-- Totals for the admin page, so it does not download every row.
create or replace function public.partner_click_counts(p_since timestamptz)
returns table (partner text, placement text, clicks bigint)
language sql
stable
set search_path = public
as $$
  select partner, placement, count(*) as clicks
    from public.partner_clicks
   where p_since is null or created_at >= p_since
   group by partner, placement
   order by partner, placement;
$$;

-- Postgres grants EXECUTE to PUBLIC on every new function: take it back.
revoke all on function public.partner_click_counts(timestamptz) from public, anon, authenticated;

insert into public.applied_migrations (version, name)
values ('20261207094500', 'partner_clicks')
on conflict (version) do nothing;

commit;

-- ── Check, after running (SQL Editor) ────────────────────────────────────────
--
--   -- the table exists and is empty or growing
--   select count(*) from public.partner_clicks;
--
--   -- totals since the start
--   select * from public.partner_click_counts(null);
--
-- Then run `npm run audit:live`: partner_clicks must not be readable with the
-- anon key.
