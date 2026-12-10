-- Migration 20261210120000 — housing agencies manage their own listings
--
-- Why: until now every listing reached the map in one of two ways. A partner
-- scraper (scripts/<partner>/import.ts) copied the agency's website, or an
-- owner emailed us and we inserted the flat by hand. Either way the agency
-- could change nothing: a new price, a booked room or a new photo waited for
-- our next import. On 10 Dec 2026 the owners decided (Place to Stay asked for
-- it first) that the agencies we sponsor get an account and manage their
-- listings on the site themselves:
--
--   - a sponsored agency edits, hides and adds its listings, and what it does
--     goes on the map at once, without the review queue;
--   - its listings carry its badge (`source`), exactly like the imported ones;
--   - from then on the agency, not the scraper, has the last word: the import
--     scripts stop for a source that an agency manages (see the check at the
--     top of each scripts/<partner>/import.ts);
--   - everybody else keeps the rules of housing_listing_review.sql: nothing is
--     posted from the site, and an edit to an approved listing goes back to
--     the queue.
--
-- What it adds:
--
--   housing_agencies           one row per sponsored agency: the account, the
--                              agency's key (the `source` of its listings and
--                              of app/data/housing-partners.ts) and its name.
--                              Written only by the admin page (service role).
--   my_housing_agency()        the caller's agency key, or null. Used by the
--                              trigger and the insert policy below.
--   enforce_housing_listing_review()   rewritten: same rules as before, plus
--                              the agency branch and a lock on source/source_id.
--   "Users create own listings"        an agency's insert is accepted as
--                              approved; anybody else's must still be pending.
--
-- Who uses it, checked in the code before writing this file:
--
--   housing_agencies   app/admin/actions.ts (insert/delete, service role)
--                      app/admin/page.tsx (read, service role)
--                      app/account/page.tsx (read own row, browser)
--                      scripts/*/import.ts (read, service role)
--   housing_listings   app/account/page.tsx (insert/update/delete own rows)
--
-- Safe to run more than once.

begin;

-- ── The agencies ─────────────────────────────────────────────────────────────

create table if not exists public.housing_agencies (
  -- One agency per account. Deleting the account removes the agency row; the
  -- listings themselves are deleted by app/api/account/delete/route.ts.
  user_id    uuid primary key references auth.users(id) on delete cascade,
  -- The listings' `source`: the key of app/data/housing-partners.ts for an
  -- agency we also import (e.g. "placetostay"), or a new key for one we don't.
  source     text not null unique check (source ~ '^[a-z0-9-]{2,40}$'),
  name       text not null check (char_length(name) between 1 and 80),
  created_at timestamptz not null default now()
);

alter table public.housing_agencies enable row level security;

-- An account may see its own row (the account page reads it to show the
-- agency tools). Nobody may write from the browser: only the service role,
-- which ignores RLS, adds or removes an agency.
drop policy if exists "Agencies read own row" on public.housing_agencies;
create policy "Agencies read own row"
  on public.housing_agencies for select
  using (auth.uid() = user_id);

revoke insert, update, delete on public.housing_agencies from anon, authenticated;

-- ── Whose agency is calling ──────────────────────────────────────────────────

-- Security definer so the answer doesn't depend on the policy above, and with
-- no argument so nobody can ask it about somebody else's account.
create or replace function public.my_housing_agency()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select source from public.housing_agencies where user_id = auth.uid();
$$;

revoke all on function public.my_housing_agency() from public, anon;
grant execute on function public.my_housing_agency() to authenticated;

-- ── The review rule, with the agency branch ──────────────────────────────────
--
-- Same function name and trigger as supabase/housing_listing_review.sql, so
-- this replaces it in place. What did not change keeps the reasons written
-- there (why it is security invoker, why the default status is 'approved', why
-- the comparison is on jsonb).

create or replace function public.enforce_housing_listing_review()
returns trigger as $$
declare
  agency text;
begin
  if current_user in ('service_role', 'postgres', 'supabase_admin') then
    return new;
  end if;

  agency := public.my_housing_agency();

  if tg_op = 'INSERT' then
    new.reviewed_at := null;
    if agency is not null then
      -- A sponsored agency publishes directly, under its own badge.
      new.status := 'approved';
      new.source := agency;
    else
      -- Whatever the client sent, anybody else's listing starts in the queue,
      -- and nobody may dress it up as a partner listing.
      new.status := 'pending';
      new.source := null;
    end if;
    -- source_id is the id on the partner's website: only imports set it.
    new.source_id := null;
    return new;
  end if;

  -- Only an admin moves a listing between states, or dates the decision. That
  -- holds for agencies too: a listing we rejected stays rejected.
  if new.status is distinct from old.status
     or new.reviewed_at is distinct from old.reviewed_at then
    raise exception 'housing_listings.status is set by an admin review, not by the owner';
  end if;

  -- The badge and the import key are ours: an owner who could rewrite them
  -- could put another partner's name on a listing, or make an import overwrite it.
  if new.source is distinct from old.source
     or new.source_id is distinct from old.source_id then
    raise exception 'housing_listings.source is set by 4UNI, not by the owner';
  end if;

  -- A sponsored agency's edits go live as they are.
  if agency is not null then
    return new;
  end if;

  -- Anybody else: an edit to an approved listing sends it back to the queue,
  -- otherwise the review decides nothing. is_active (hiding and showing) is
  -- not a content change.
  if old.status = 'approved'
     and (to_jsonb(new) - 'status' - 'verified' - 'is_active' - 'updated_at' - 'reviewed_at')
         is distinct from
         (to_jsonb(old) - 'status' - 'verified' - 'is_active' - 'updated_at' - 'reviewed_at')
  then
    new.status := 'pending';
    new.reviewed_at := null;
  end if;

  return new;
end;
$$ language plpgsql set search_path = public;

drop trigger if exists housing_listings_review on housing_listings;
create trigger housing_listings_review
  before insert or update on housing_listings
  for each row execute function public.enforce_housing_listing_review();

-- ── Who may insert ───────────────────────────────────────────────────────────
--
-- WITH CHECK is evaluated on the row the BEFORE trigger returns. An agency's
-- row arrives as 'approved' and passes on the second half; anybody else's must
-- be 'pending', as before. If the trigger were ever dropped, the column
-- default ('approved') would make an ordinary user's insert fail here: the
-- fail-closed check of housing_listing_review.sql still holds.
drop policy if exists "Users create own listings" on housing_listings;
create policy "Users create own listings"
  on housing_listings for insert
  with check (
    auth.uid() = created_by
    and (status = 'pending' or public.my_housing_agency() is not null)
  );

insert into public.applied_migrations (version, name)
values ('20261210120000', 'housing_agencies')
on conflict (version) do nothing;

commit;
