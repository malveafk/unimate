import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { logAction } from "@/utils/log";
import { safeNextPath } from "@/utils/safeNextPath";

// Landing route for "Continue with Google" (and for auth emails still using
// the old {{ .ConfirmationURL }} templates): exchanges the PKCE code for a
// session, then sends the user on.
//
// `next` comes from the query string, so anyone can write it. It used to be
// glued onto the origin as text: "?next=@evil.example" became
// "https://www.4uni.online@evil.example", which a browser reads as the site
// evil.example with "www.4uni.online" as the user name. A link to our own
// domain could therefore drop a freshly signed-in user on somebody else's
// page. safeNextPath() accepts only a path on this site, and the URL is built
// by the URL constructor instead of by concatenation.
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = safeNextPath(searchParams.get("next"));

  if (code) {
    try {
      const supabase = await createClient();
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (!error) {
        const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
        await logAction("oauth_login", ip);
        return NextResponse.redirect(new URL(next, origin));
      }
    } catch (error) {
      // Supabase unreachable or misconfigured: the error page, not a blank 500.
      console.error("auth/callback: code exchange threw:", error instanceof Error ? error.message : error);
    }
  }

  // An old-template reset link carries next=/auth/reset-password: pass that on
  // so the error page offers a new reset link rather than a new sign-up link.
  const errorUrl = new URL("/auth/auth-code-error", origin);
  if (next === "/auth/reset-password") errorUrl.searchParams.set("type", "recovery");
  return NextResponse.redirect(errorUrl);
}
