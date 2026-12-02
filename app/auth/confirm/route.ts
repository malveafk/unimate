import { NextResponse } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createClient } from "@/utils/supabase/server";
import { safeNextPath } from "@/utils/safeNextPath";

// Landing route for the links in the auth emails (see supabase/email-templates):
//   /auth/confirm?token_hash=...&type=email|recovery[&next=/path]
//
// Unlike /auth/callback, which exchanges a PKCE code and therefore needs the
// code-verifier cookie of the browser that started the flow, a token hash is
// verified on its own. The link works in any browser, e.g. sign up on a laptop
// and open the email on a phone.

// EmailOtpType is an open string type in auth-js, so the value from the query
// string is checked at runtime against the values Supabase documents.
const EMAIL_OTP_TYPES: readonly string[] = [
  "signup",
  "invite",
  "magiclink",
  "recovery",
  "email_change",
  "email",
];

// Next answers HEAD by running GET when no HEAD is exported. Mail scanners and
// link previewers probe links with HEAD, and a token hash works once: answering
// the probe with GET would use up the link before the student clicks it.
export function HEAD() {
  return new Response(null, { status: 200 });
}

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const tokenHash = searchParams.get("token_hash");
  const rawType = searchParams.get("type");
  const type: EmailOtpType | null =
    rawType !== null && EMAIL_OTP_TYPES.includes(rawType) ? rawType : null;

  if (tokenHash && type) {
    try {
      const supabase = await createClient();
      const { error } = await supabase.auth.verifyOtp({ type, token_hash: tokenHash });
      if (!error) {
        const next = safeNextPath(
          searchParams.get("next"),
          type === "recovery" ? "/auth/reset-password" : "/"
        );
        return NextResponse.redirect(new URL(next, origin));
      }
      console.error("auth/confirm: verifyOtp failed:", error.message);
    } catch (err) {
      console.error("auth/confirm: verifyOtp threw:", err);
    }
  }

  // Only the validated type is passed on, so the error page knows which link
  // to offer again. Never the token hash or the Supabase error.
  const errorUrl = new URL("/auth/auth-code-error", origin);
  if (type) errorUrl.searchParams.set("type", type);
  return NextResponse.redirect(errorUrl);
}
