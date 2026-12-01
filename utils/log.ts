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
  return true;
}
