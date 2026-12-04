import { createClient } from "@supabase/supabase-js";

// The only actions the browser may report through POST /api/log. They are the
// three that logEvent() in app/components/AuthModal.tsx sends.
export const CLIENT_LOG_ACTIONS = ["login", "signup", "password_reset_requested"] as const;
export type ClientLogAction = (typeof CLIENT_LOG_ACTIONS)[number];

// "oauth_login" is written by app/auth/callback/route.ts on the server, after
// the code exchange has succeeded. It is NOT in the list above on purpose: an
// action the server can vouch for must not be forgeable over HTTP.
export type LogAction = ClientLogAction | "oauth_login";

export function isClientLogAction(value: unknown): value is ClientLogAction {
  return typeof value === "string" && (CLIENT_LOG_ACTIONS as readonly string[]).includes(value);
}

export async function logAction(action: LogAction, ip: string): Promise<boolean> {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const { error } = await supabase.from("logs").insert([{ action, ip }]);
  if (error) {
    console.error("Failed to write log:", error.message);
    return false;
  }

  // Retention. The privacy policy says technical logs are deleted after 90
  // days; purge_technical_data() does it (supabase/migrations/
  // 20261201100300_technical_data_retention.sql). It is also scheduled daily
  // with pg_cron, but calling it here, whenever somebody signs in, needs no
  // setup and still works on a database where pg_cron is not enabled.
  // Best-effort: until that migration is run the function does not exist, the
  // call fails, and nothing else changes.
  try {
    const { error: purgeError } = await supabase.rpc("purge_technical_data");
    if (purgeError) console.error("Log retention purge failed:", purgeError.message);
  } catch (purgeError) {
    console.error("Log retention purge failed:", purgeError instanceof Error ? purgeError.message : purgeError);
  }
  return true;
}
