import { isClientLogAction, logAction } from '@/utils/log'
import { consumeRateLimitOutcome } from '@/utils/rateLimit'
import { createClient } from '@/utils/supabase/server'

// This endpoint is public by necessity: "signup" and "password_reset_requested"
// happen before any session exists. So what it accepts is narrowed as far as
// it goes, in order of cost: size, shape, allowlist, rate limit, session.

// The largest legitimate body is {"action":"password_reset_requested"}, 37
// bytes. 1 KB is generous for that and still nothing worth buffering.
const MAX_BODY_BYTES = 1024

// Per IP address, all three actions together. One person logs in a few times a
// day, signs up once, resets a password now and then: a handful of events per
// DAY. But an address is not a person (a flat, a dorm, a campus network or a
// mobile carrier put many students behind one), and the realistic peak is a
// classroom signing up in the same hour. 20 per hour covers most of that and
// still caps one address at about 480 rows a day (20 x 24). Going over costs a
// line of statistics and nothing else, because the browser ignores the
// response; the window is an hour and not a day so that a shared address is
// counted again soon.
const RATE_LIMIT_MAX = 20
const RATE_LIMIT_WINDOW_SECONDS = 60 * 60

// Reads the body and gives up as soon as it is larger than maxBytes (null).
// Content-Length alone cannot be trusted: it can be missing (chunked upload)
// or simply lower than what is sent.
async function readBody(request: Request, maxBytes: number): Promise<string | null> {
    if (!request.body) return ''
    const reader = request.body.getReader()
    const decoder = new TextDecoder()
    let size = 0
    let text = ''
    try {
        for (;;) {
            const { done, value } = await reader.read()
            if (done) return text + decoder.decode()
            size += value.byteLength
            if (size > maxBytes) {
                await reader.cancel().catch(() => {})
                return null
            }
            text += decoder.decode(value, { stream: true })
        }
    } catch {
        // The upload broke off half way: there is nothing valid to parse.
        return ''
    }
}

export async function POST(request: Request) {
    if (Number(request.headers.get('content-length')) > MAX_BODY_BYTES) {
        return Response.json({ error: 'Payload too large.' }, { status: 413 })
    }
    const raw = await readBody(request, MAX_BODY_BYTES)
    if (raw === null) {
        return Response.json({ error: 'Payload too large.' }, { status: 413 })
    }

    let body: unknown = null
    try {
        body = JSON.parse(raw)
    } catch {
        // Not JSON: body stays null and is refused just below.
    }
    const action = (body as { action?: unknown } | null)?.action

    // "oauth_login" is a real action but a server-only one: it is not in the
    // client list, so it is refused here like any other unknown string.
    if (!isClientLogAction(action)) {
        return Response.json({ error: 'Invalid action.' }, { status: 400 })
    }

    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'

    // Before the session check on purpose: that check is a round-trip to
    // Supabase Auth whenever a cookie is present, and it must not be free to
    // trigger either. Requests without the header share the 'unknown' bucket.
    const limit = await consumeRateLimitOutcome(`log:${ip}`, RATE_LIMIT_MAX, RATE_LIMIT_WINDOW_SECONDS)
    if (limit === 'unavailable') {
        return Response.json({ error: 'Logging is temporarily unavailable.' }, { status: 503 })
    }
    if (limit === 'limited') {
        return Response.json({ error: 'Too many requests.' }, { status: 429 })
    }

    // "login" is reported right after a successful password sign-in, so the
    // session cookie is already there: without a valid one the claim is false.
    if (action === 'login') {
        let user = null
        try {
            const supabase = await createClient()
            user = (await supabase.auth.getUser()).data.user
        } catch {
            // Could not verify the session: treated as no session.
        }
        if (!user) {
            return Response.json({ error: 'Not signed in.' }, { status: 401 })
        }
    }

    const ok = await logAction(action, ip)
    if (!ok) return Response.json({ error: 'Failed to log action.' }, { status: 500 })
    return Response.json({ ok: true })
}
