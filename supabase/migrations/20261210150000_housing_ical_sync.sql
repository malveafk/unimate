-- Migration 20261210150000 — state of the daily calendar sync
--
-- Why: listings can carry the link of their booking calendar (ical_url, from
-- 20261210130000_housing_listing_ical.sql). A daily job now reads those
-- calendars and copies the availability onto the listing (utils/icalSync.ts,
-- run by app/api/cron/ical-sync/route.ts). It needs three things the table
-- doesn't have:
--
--   ical_synced_at   when the calendar was last read; shown to the owner.
--   ical_error       why the last read failed (null when it worked); shown to
--                    the owner, who is the only one who can fix the link.
--   ical_hidden      true when the SYNC hid the listing because the calendar
--                    has no free month ahead. The next run shows it again as
--                    soon as the calendar frees up. A listing its owner hid by
--                    hand has this false, so the sync never shows it again.
--
-- Who uses it, checked in the code before writing this file:
--
--   these columns   utils/icalSync.ts (read and write, service role)
--                   app/account/page.tsx (read own rows)
--
-- The sync writes with the service role, which the review trigger lets
-- through: a date the calendar moved does not send a listing back to review.
--
-- Safe to run more than once.

begin;

alter table public.housing_listings
  add column if not exists ical_synced_at timestamptz,
  add column if not exists ical_error     text check (ical_error is null or char_length(ical_error) <= 200),
  add column if not exists ical_hidden    boolean not null default false;

-- The job reads only listings with a calendar.
create index if not exists housing_listings_ical_idx
  on public.housing_listings (id) where ical_url is not null;

insert into public.applied_migrations (version, name)
values ('20261210150000', 'housing_ical_sync')
on conflict (version) do nothing;

commit;
