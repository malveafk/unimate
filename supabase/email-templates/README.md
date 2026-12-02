# Auth email templates

The emails Supabase sends for 4UNI, sent through Resend (SMTP set in
Authentication > Emails > SMTP Settings). Supabase does not read these files:
they are the source copy, pasted by hand into the dashboard. Edit them here
first, then paste again, so the repository stays the reference.

Where: Supabase dashboard > Authentication > Emails > Templates.

| Template in Supabase | File                  | Subject                     | Sent when                                             |
|----------------------|-----------------------|-----------------------------|-------------------------------------------------------|
| Confirm sign up      | `confirm-signup.html` | Confirm your email for 4UNI | `supabase.auth.signUp` in `app/components/AuthModal.tsx` |
| Reset password       | `reset-password.html` | Reset your 4UNI password    | `resetPasswordForEmail` in the same file              |

Both are also sent again from the "Send me a new link" form on
`app/auth/auth-code-error` (`resend` for the sign-up one,
`resetPasswordForEmail` for the reset one).

The other templates (Invite user, Magic link, Change email address,
Reauthentication) are not triggered by the site today and keep Supabase's
defaults.

Variables used, as documented by Supabase: `{{ .TokenHash }}` (the hashed
one-time token of that email, used to build the link), `{{ .SiteURL }}` (the
Site URL in URL Configuration: the origin of the link, and the footer link),
`{{ .Email }}` (the recipient).

Rules the files follow, so email clients render them the same way: table
layout, inline styles only, no images (often blocked by default), no web
fonts, light background (dark mode in mail apps is unreliable), and the link
repeated as text under the button for clients that break buttons. Do not add
click tracking in Resend: it rewrites the confirmation link.

## The link: token hash instead of ConfirmationURL

Both templates link to the site's own route `app/auth/confirm/route.ts`:

| Template        | Link (three times in each file: button, text link, its label)                                    |
|-----------------|--------------------------------------------------------------------------------------------------|
| Confirm sign up | `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email`                             |
| Reset password  | `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=recovery&next=/auth/reset-password` |

What changed (December 2026 audit): the templates used `{{ .ConfirmationURL }}`
until then.

Why: `@supabase/ssr` always uses the PKCE flow. With `{{ .ConfirmationURL }}`
the email link comes back to `/auth/callback?code=...`, and exchanging that
code needs a code-verifier cookie that exists only in the browser where the
user signed up or asked for the reset. Whoever signed up on a laptop and opened
the email on a phone ended on "Sign-in link expired". The token-hash link is
checked by the server with `supabase.auth.verifyOtp({ type, token_hash })`,
which needs no cookie, so it works in any browser and on any device.

Details:

- `type=email` is the value Supabase documents for the sign-up confirmation,
  `type=recovery` the one for the password reset (Supabase docs: Auth >
  Password-based, sections "PKCE flow").
- `next` is where the route sends the user after the check. Only a path of
  this site is accepted (`utils/safeNextPath.ts`); anything else falls back to
  `/`, or to `/auth/reset-password` for a recovery link.
- When the check fails (link already used, expired, tampered) the user lands
  on `/auth/auth-code-error`, which offers "Back to sign in" and "Send me a
  new link".
- Links always start with the Site URL, whatever deployment asked for the
  email. An email requested from localhost or from a preview deployment opens
  the production site. To try a link on another deployment, replace the origin
  by hand and keep everything from `/auth/confirm` on.
- As before, the link is single use: a mail scanner that opens links before
  the user does uses it up. The user then finds the error page above and can
  ask for a new one.

## Updating the Supabase dashboard

The order matters: the new links point at `/auth/confirm` on the Site URL, so
that route has to be live there first.

1. Deploy the site to production with `app/auth/confirm/route.ts` in it, and
   check that `https://www.4uni.online/auth/confirm` answers with a redirect
   to the "Sign-in link expired" page (that is the expected answer without a
   token).
2. Supabase dashboard > Authentication > URL Configuration > Site URL: set the
   production origin, `https://www.4uni.online`, with no path and no trailing
   slash. Save.
3. Authentication > Emails > Templates > Confirm sign up. Set the subject to
   `Confirm your email for 4UNI`. In the message body open the source (HTML)
   view, select everything, paste the whole content of `confirm-signup.html`.
   Save.
4. Authentication > Emails > Templates > Reset password. Set the subject to
   `Reset your 4UNI password`. In the message body open the source (HTML)
   view, select everything, paste the whole content of `reset-password.html`.
   Save.
5. Sign up with a new address in one browser and open the email in a different
   browser or on a phone. The link must start with
   `https://www.4uni.online/auth/confirm?token_hash=` and must open the home
   page signed in.
6. Ask for a password reset in one browser and open the email in a different
   browser or on a phone. The link must open "Set a new password"; set one and
   sign in with it.
7. Open the password-reset link a second time: it must show "Sign-in link
   expired" with the two actions. Wait a minute (Supabase limits how often it
   emails one address), then "Send me a new link" must deliver a new reset
   email. Do not expect a new email for a sign-up link that was already used:
   the account is confirmed, so there is nothing left to confirm, and the page
   shows the same neutral sentence on purpose.

Until steps 2-4 are done the dashboard keeps sending the old
`{{ .ConfirmationURL }}` links. They still go through `/auth/callback`, which
is unchanged and keeps working in the browser that asked for the email, so
deploying the code before touching the dashboard breaks nothing. For the same
reason `emailRedirectTo` / `redirectTo` in `AuthModal.tsx` stay: the old
templates need them, the new ones ignore them.
