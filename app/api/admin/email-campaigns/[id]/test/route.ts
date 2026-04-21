import { NextResponse } from 'next/server'
import { requireAdminAuth } from '@/lib/admin-auth'
import { getMarketingAdminErrorMessage, sendCampaignTest } from '@/lib/fan-mailing'

export const runtime = 'nodejs'

export async function POST(
  _request: Request,
  context: { params: Promise<Record<string, string | string[] | undefined>> },
) {
  try {
    await requireAdminAuth()
    const resolvedParams = await context.params
    const id = typeof resolvedParams.id === 'string' ? resolvedParams.id : ''

    if (!id) {
      return NextResponse.json({ error: 'Missing campaign id.' }, { status: 400 })
    }

    const result = await sendCampaignTest(id)

    return NextResponse.json(result)
  } catch (error) {
    console.error('[email-campaigns] Failed to send test email', error)
    const message = getMarketingAdminErrorMessage(error)

    return NextResponse.json(
      { error: message || 'Failed to send test email.' },
      { status: message ? 503 : 500 },
    )
  }
}
