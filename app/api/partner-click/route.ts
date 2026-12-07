import { parsePartnerClick } from '@/utils/partnerClicks'
import { consumeRateLimitOutcome } from '@/utils/rateLimit'
import { createAdminClient } from '@/utils/supabase/admin'

// Counts one click that sends a student to a housing partner (utils/partnerClicks.ts).
// Public by necessity, since anyone browsing /housing may click, so it is
// narrowed the same way as /api/log: size, shape, allowlist, rate limit.
//
// The counts are shown to the partners, so a forged click is the risk that
// matters. The rate limit caps what one address can add; it cannot stop a
// determined person with many addresses, which is why the admin page calls
// these figures clicks counted, not proof.

// The largest legitimate body is under 200 bytes.
const MAX_BODY_BYTES = 1024

// Per IP address. A student comparing flats opens a few listings and maybe
// writes on WhatsApp: a handful of clicks. A whole dorm behind one address
// still fits in 60 an hour. The IP is used only as the key of this counter
// (rate_limits, purged with the other technical data) and never reaches
// partner_clicks.
const RATE_LIMIT_MAX = 60
const RATE_LIMIT_WINDOW_SECONDS = 60 * 60

export async function POST(request: Request) {
    if (Number(request.headers.get('content-length')) > MAX_BODY_BYTES) {
        return Response.json({ error: 'Payload too large.' }, { status: 413 })
    }
    let raw: string
    try {
        raw = await request.text()
    } catch {
        return Response.json({ error: 'Invalid body.' }, { status: 400 })
    }
    // Content-Length can be missing or wrong: check what really arrived.
    if (raw.length > MAX_BODY_BYTES) {
        return Response.json({ error: 'Payload too large.' }, { status: 413 })
    }

    let body: unknown = null
    try {
        body = JSON.parse(raw)
    } catch {
        // Not JSON: refused just below.
    }
    const click = parsePartnerClick(body)
    if (!click) return Response.json({ error: 'Invalid click.' }, { status: 400 })

    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
    const limit = await consumeRateLimitOutcome(`partner-click:${ip}`, RATE_LIMIT_MAX, RATE_LIMIT_WINDOW_SECONDS)
    if (limit === 'unavailable') {
        return Response.json({ error: 'Counting is temporarily unavailable.' }, { status: 503 })
    }
    if (limit === 'limited') {
        return Response.json({ error: 'Too many requests.' }, { status: 429 })
    }

    const { error } = await createAdminClient().from('partner_clicks').insert([{
        partner: click.partner,
        placement: click.placement,
        city: click.city ?? null,
        listing_id: click.listingId ?? null,
    }])
    if (error) {
        // Most likely the migration has not been run on this database yet.
        console.error('Failed to count partner click:', error.message)
        return Response.json({ error: 'Failed to count click.' }, { status: 500 })
    }
    return new Response(null, { status: 204 })
}
