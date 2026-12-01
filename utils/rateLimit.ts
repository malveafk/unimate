import { createAdminClient } from "@/utils/supabase/admin";

// Server only: it uses the service role key, which never reaches the browser.
//
// The counter lives in Postgres (supabase/migrations/20261201100200_rate_limits.sql)
// and not in a Map in this module, because on serverless every instance has its
// own memory: a limit kept in memory is a limit per instance, which is no limit.

// "unavailable" is kept apart from "limited" so that a caller can tell a
// visitor who is over the limit (429) from a limiter that could not answer
// (503): the migration not applied yet, the database unreachable, a bad result.
export type RateLimitOutcome = "allowed" | "limited" | "unavailable";

// Counts one request against `key` and says what happened. Never throws.
export async function consumeRateLimitOutcome(
  key: string,
  max: number,
  windowSeconds: number
): Promise<RateLimitOutcome> {
  try {
    const admin = createAdminClient();
    const { data, error } = await admin.rpc("consume_rate_limit", {
      p_key: key,
      p_max: max,
      p_window_seconds: windowSeconds,
    });
    if (error) throw error;
    if (data === true) return "allowed";
    if (data === false) return "limited";
    // The function only ever returns true or false. Anything else means we are
    // not talking to the function we think we are.
    throw new Error(`consume_rate_limit returned ${JSON.stringify(data)}`);
  } catch (error) {
    // The key is left out on purpose: it usually contains an IP address.
    console.error("Rate limit check failed:", error);
    return "unavailable";
  }
}

// True only when the request is within the limit. FAILS CLOSED: any error,
// including the function not existing on the live database yet, is a false.
// A limiter that lets everything through when it breaks protects nothing at
// the one moment it is needed.
export async function consumeRateLimit(
  key: string,
  max: number,
  windowSeconds: number
): Promise<boolean> {
  return (await consumeRateLimitOutcome(key, max, windowSeconds)) === "allowed";
}
