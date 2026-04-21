import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { requireAdminAuth } from '@/lib/admin-auth'
import { getMarketingAdminErrorMessage, sendCampaignNow } from '@/lib/fan-mailing'

export const runtime = 'nodejs'

const sendSchema = z.object({
  confirmSend: z.literal(true),
})

export async function POST(
  request: NextRequest,
  context: { params: Promise<Record<string, string | string[] | undefined>> },
) {
  try {
    await requireAdminAuth()
    const resolvedParams = await context.params
    const id = typeof resolvedParams.id === 'string' ? resolvedParams.id : ''

    if (!id) {
      return NextResponse.json({ error: 'Missing campaign id.' }, { status: 400 })
    }

    const payload = await request.json()
    const parsed = sendSchema.safeParse(payload)

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Campaign send requires explicit confirmation.' },
        { status: 400 },
      )
    }

    const result = await sendCampaignNow(id)
    return NextResponse.json(result)
  } catch (error) {
    console.error('[email-campaigns] Failed to send campaign', error)
    const message = getMarketingAdminErrorMessage(error)

    return NextResponse.json(
      { error: message || 'Failed to send campaign.' },
      { status: message ? 503 : 500 },
    )
  }
}
