import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { requireAdminAuth } from '@/lib/admin-auth'
import { getMarketingAdminErrorMessage, saveCampaignDraft } from '@/lib/fan-mailing'

export const runtime = 'nodejs'

const campaignSchema = z.object({
  subject: z.string().min(3).max(200),
  previewText: z.string().max(200),
  audienceFilter: z.object({
    kind: z.enum(['all', 'tag', 'source', 'test']),
    value: z.string().max(120).optional(),
  }),
  content: z.object({
    templateKey: z.enum([
      'new_release_announcement',
      'music_video_announcement',
      'ep_album_reminder',
      'exclusive_fan_update',
      'test_email',
    ]),
    heading: z.string().min(3).max(200),
    body: z.string().min(10).max(12000),
    ctaLabel: z.string().max(80).optional(),
    ctaUrl: z.string().url().or(z.literal('')).optional(),
    physicalAddress: z.string().max(300).optional(),
  }),
})

export async function PUT(
  request: NextRequest,
  context: { params: Promise<Record<string, string | string[] | undefined>> },
) {
  try {
    const session = await requireAdminAuth()
    const resolvedParams = await context.params
    const id = typeof resolvedParams.id === 'string' ? resolvedParams.id : ''

    if (!id) {
      return NextResponse.json({ error: 'Missing campaign id.' }, { status: 400 })
    }

    const payload = await request.json()
    const parsed = campaignSchema.safeParse(payload)

    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid campaign payload.' }, { status: 400 })
    }

    const campaign = await saveCampaignDraft(parsed.data, session.id, id)
    return NextResponse.json({ campaign })
  } catch (error) {
    console.error('[email-campaigns] Failed to update campaign', error)
    const message = getMarketingAdminErrorMessage(error)

    return NextResponse.json(
      { error: message || 'Failed to update campaign draft.' },
      { status: message ? 503 : 500 },
    )
  }
}
