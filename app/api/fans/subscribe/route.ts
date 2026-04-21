import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { getConsentCopy, subscribeFan } from '@/lib/fan-mailing'
import { normalizeTags } from '@/lib/email-marketing'
import { rateLimit } from '@/lib/simple-rate-limit'

export const runtime = 'nodejs'

const subscribeSchema = z.object({
  email: z.string().email(),
  name: z.string().max(120).optional(),
  phone: z.string().max(50).optional(),
  source: z.string().max(80).optional(),
  tags: z.union([z.array(z.string().max(40)), z.string().max(200)]).optional(),
  marketingConsent: z.literal(true),
  consentTimestamp: z.string().datetime().optional(),
  consentText: z.string().max(500).optional(),
  resubscribe: z.boolean().optional(),
  website: z.string().max(200).optional(),
})

function getRequestIp(request: NextRequest) {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) {
    return forwarded.split(',')[0]?.trim() || null
  }

  return request.headers.get('x-real-ip')
}

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json()
    const parsed = subscribeSchema.safeParse(payload)

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, message: 'Please enter a valid email and confirm consent.' },
        { status: 400 },
      )
    }

    if (parsed.data.website) {
      return NextResponse.json(
        { ok: true, message: 'Thanks for signing up.' },
        { status: 200 },
      )
    }

    const ip = getRequestIp(request)
    const rateKey = `subscribe:${ip || parsed.data.email.toLowerCase()}`
    const allowed = rateLimit(rateKey, 6, 10 * 60 * 1000)

    if (!allowed) {
      return NextResponse.json(
        { ok: false, message: 'Too many signup attempts. Please wait a few minutes and try again.' },
        { status: 429 },
      )
    }

    const result = await subscribeFan({
      email: parsed.data.email,
      name: parsed.data.name,
      phone: parsed.data.phone,
      source: parsed.data.source || 'website',
      tags: normalizeTags(parsed.data.tags),
      marketingConsent: true,
      consentTimestamp: parsed.data.consentTimestamp,
      consentText: parsed.data.consentText || getConsentCopy(),
      consentIp: ip,
      resubscribe: parsed.data.resubscribe,
    })

    if (!result.ok) {
      const status =
        result.code === 'requires_resubscribe_confirmation'
          ? 409
          : result.code === 'forbidden_status'
            ? 403
            : result.code === 'invalid'
              ? 400
              : 503

      return NextResponse.json(
        {
          ok: false,
          code: result.code,
          message: result.message,
        },
        { status },
      )
    }

    return NextResponse.json(
      {
        ok: true,
        created: result.created,
        alreadySubscribed: result.alreadySubscribed || false,
        message: result.message,
      },
      { status: 200 },
    )
  } catch (error) {
    console.error('[mailing-list] Subscribe route failed', error)
    return NextResponse.json(
      { ok: false, message: 'We could not save your signup right now.' },
      { status: 500 },
    )
  }
}
