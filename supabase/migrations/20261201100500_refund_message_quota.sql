-- Migration 20261201100500 — give a chat message back when it got no answer
--
-- Run after 20261201100100_lock_down_logs_and_quota.sql.
--
-- Why this file exists.
--
-- /api/chat reserves one of the student's ten daily messages BEFORE it calls
-- the model, with consume_message_quota. It has to: reserving first, in one
-- atomic statement, is what stops twenty parallel requests from all passing a
-- "have you got any left?" check together. The cost was that a message stayed
-- counted even when the model call then failed, so an outage on our side ate
-- the student's quota while giving nothing back.
--
-- This adds the other half: refund_message_quota(), which the route calls when
-- a reserved message ends without an answer (app/api/chat/route.ts,
-- refundMessage). Until this file is run the route's call simply fails, is
-- logged, and the message stays counted, exactly as before.
--
-- It can only ever lower today's counter, never below zero, and only for the
-- identifier it is given; a row from a previous day is left alone (the next
-- message resets it anyway). Like consume_message_quota it is for the server
-- only.
--
-- Safe to run more than once.

create or replace function public.refund_message_quota(p_identifier text)
returns void as $$
begin
  update public.message_quota
     set messages_used = greatest(messages_used - 1, 0)
   where identifier = p_identifier
     and updated_at::date = current_date;
end;
$$ language plpgsql security definer set search_path = public;

revoke execute on function public.refund_message_quota(text) from public, anon, authenticated;
grant execute on function public.refund_message_quota(text) to service_role;

insert into public.applied_migrations (version, name)
values ('20261201100500', 'refund_message_quota')
on conflict (version) do nothing;

-- ── Check, after running (SQL Editor) ────────────────────────────────────────
--
--   -- must be false, false, true
--   select has_function_privilege('anon',          'public.refund_message_quota(text)', 'execute'),
--          has_function_privilege('authenticated', 'public.refund_message_quota(text)', 'execute'),
--          has_function_privilege('service_role',  'public.refund_message_quota(text)', 'execute');
--
--   -- behaviour, on a throwaway identifier (cleaned up at the end)
--   select public.consume_message_quota('refund-test', 10);   -- true, counter = 1
--   select public.consume_message_quota('refund-test', 10);   -- true, counter = 2
--   select public.refund_message_quota('refund-test');        --       counter = 1
--   select messages_used from public.message_quota where identifier = 'refund-test';   -- 1
--   select public.refund_message_quota('refund-test');
--   select public.refund_message_quota('refund-test');        -- stays at 0, never negative
--   select messages_used from public.message_quota where identifier = 'refund-test';   -- 0
--   delete from public.message_quota where identifier = 'refund-test';
