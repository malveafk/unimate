-- Migration 20261210130000 — a calendar link (iCal) on each listing
--
-- Why: agencies keep their bookings in another system (Airbnb, Booking, their
-- own software). Each room there has an iCal link: an address that lists the
-- booked periods. Place to Stay asked to paste that link into each listing, so
-- that availability can follow the real bookings instead of being retyped.
--
-- This file only stores the link. Reading the calendars and updating
-- available_from / is_active from them is a later step, to be designed on real
-- links from the agencies (a booking calendar says when a room is taken, not
-- when a student can move in).
--
-- Who uses it, checked in the code before writing this file:
--
--   housing_listings.ical_url   app/account/page.tsx (read and write own rows)
--
-- The owner writes it like any other column, under the policies and the review
-- trigger that already exist: for a sponsored agency the change applies at
-- once, for anybody else an edit to an approved listing goes back to review.
-- The housing map does not read it.
--
-- Safe to run more than once.

begin;

alter table public.housing_listings
  add column if not exists ical_url text;

-- Postgres has no ADD CONSTRAINT IF NOT EXISTS, hence the guard.
do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'housing_listings_ical_url_check') then
    alter table public.housing_listings
      add constraint housing_listings_ical_url_check
      check (ical_url is null or (ical_url ~* '^https?://' and char_length(ical_url) <= 2000));
  end if;
end $$;

insert into public.applied_migrations (version, name)
values ('20261210130000', 'housing_listing_ical')
on conflict (version) do nothing;

commit;
