import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { createAdminClient } from "@/utils/supabase/admin";
import { isAdminEmail } from "@/utils/adminEmails";
import { answer, sanitizeMessages } from "@/utils/knowledge/chat";
import { chatErrorBody, type ChatErrorCode } from "@/utils/chatErrors";

// Daily free-message cap per identifier (user id, or IP for anonymous).
// The counter resets each day inside consume_message_quota (see
// supabase/message_quota.sql).
const FREE_MESSAGE_LIMIT = 10;

// The prompt, the knowledge base and the model call live in
// utils/knowledge/chat.ts (shared with scripts/knowledge/run-tests.ts).
// This route only adds rate limiting, the daily quota and the HTTP shape.
//
// Every failure carries a `code` (utils/chatErrors.ts) so the page can tell a
// used-up quota from a hiccup: before December 2026 all of them were a bare
// 429, and the page showed each one as "upgrade to Premium".
//
//   400 invalid       the request cannot be answered; nothing is counted
//   429 rate_limited  more than 20 requests in a minute; nothing is counted
//   429 daily_limit   today's free messages are used up
//   503 unavailable   the quota could not be checked, or the model failed;
//                     nothing is counted (a message that got no answer is
//                     given back, see refundMessage below)

// Burst limiter: max 20 requests per minute per IP. In memory, so on serverless
// each instance counts on its own: it trims a flood hitting one instance and
// nothing more. The limit that actually holds is the daily quota in Supabase.
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + 60_000 });
    return false;
  }
  if (entry.count >= 20) return true;
  entry.count++;
  return false;
}

function fail(code: ChatErrorCode, status: number, headers?: Record<string, string>) {
  return NextResponse.json(chatErrorBody(code), { status, headers });
}

// Gives back the message consume_message_quota just counted, when the student
// got no answer for it. Best-effort: refund_message_quota arrives with
// supabase/migrations/20261201100500_refund_message_quota.sql, and until that
// file is run the call fails and the message simply stays counted, which is
// what happened for every failure before.
async function refundMessage(quotaKey: string) {
  try {
    const { error } = await createAdminClient().rpc("refund_message_quota", { p_identifier: quotaKey });
    if (error) throw error;
  } catch (error) {
    console.error("Chat quota: refund failed:", error instanceof Error ? error.message : error);
  }
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  if (isRateLimited(ip)) {
    return fail("rate_limited", 429, { "Retry-After": "60" });
  }

  // Validate BEFORE touching the quota: a request that cannot be answered must
  // not cost the student one of their ten messages.
  const body = await req.json().catch(() => null);
  const raw = body?.messages;
  if (!Array.isArray(raw) || raw.length === 0) {
    return fail("invalid", 400);
  }
  if (raw.length > 40) {
    return NextResponse.json(
      chatErrorBody("invalid", "This conversation is too long. Please start a new chat."),
      { status: 400 },
    );
  }
  // Anthropic requires the first message to be from the user; the UI starts
  // with an assistant welcome bubble, which sanitizeMessages drops.
  const messages = sanitizeMessages(raw);
  if (messages.length === 0) {
    return fail("invalid", 400);
  }

  // Quota key: the logged-in user's id when available, otherwise the IP.
  let quotaKey = ip;
  let skipQuota = false;
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      quotaKey = user.id;
      // Admin emails are premium: no daily cap.
      skipQuota = isAdminEmail(user.email);
    }
  } catch (error) {
    // Reading the session failed — fall back to the IP so the cap still applies.
    console.error("Chat quota: failed to resolve user, using IP", error);
  }

  // Persistent, cross-instance counter in Supabase (shared across serverless
  // instances). Each request reserves one message up front, atomically, so
  // parallel requests cannot slip past the cap; a request that then fails
  // gives its message back.
  let counted = false;
  if (!skipQuota) {
    try {
      const { data: allowed, error } = await createAdminClient().rpc("consume_message_quota", {
        p_identifier: quotaKey,
        p_max_messages: FREE_MESSAGE_LIMIT,
      });
      if (error) throw error;
      if (!allowed) return fail("daily_limit", 429);
      counted = true;
    } catch (error) {
      // Fail closed: if the quota cannot be checked nobody gets unlimited
      // messages. But say what it is — a problem on our side, not a used-up
      // quota — so the page does not show it as a paywall.
      console.error("Chat quota check failed:", error);
      return fail("unavailable", 503, { "Retry-After": "120" });
    }
  }

  try {
    const result = await answer({
      messages,
      mode: body?.mode === "apply" ? "apply" : "general",
      format: body?.format === "plain" ? "plain" : "rich",
      universityId: typeof body?.universityId === "string" ? body.universityId : undefined,
    });

    // Per-request size, cost and latency, for the logs only (never sent to the client).
    console.log(
      JSON.stringify({
        evt: "chat",
        kbChars: result.stats.chars,
        countries: result.stats.countries,
        cities: result.stats.cities,
        universities: result.stats.universities,
        topics: result.stats.topics,
        ...result.usage,
        latencyMs: result.latencyMs,
      })
    );

    if (!result.text) {
      if (counted) await refundMessage(quotaKey);
      return fail("unavailable", 503);
    }

    return NextResponse.json({ message: result.text });
  } catch (error) {
    // Log the full error (with stack) server-side; never leak it to the client.
    console.error("Anthropic error:", error instanceof Error ? error.stack ?? error.message : error);
    if (counted) await refundMessage(quotaKey);
    return fail("unavailable", 503);
  }
}
