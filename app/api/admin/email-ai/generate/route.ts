import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { generateEmailDraft } from '@/lib/email-ai'
import { requireAdminAuth } from '@/lib/admin-auth'

export const runtime = 'nodejs'

const generateDraftSchema = z.object({
  description: z.string().min(10).max(500),
  releaseTitle: z.string().max(200).optional(),
  releaseType: z.enum(['single', 'album', 'update', 'reminder', 'announcement']).optional(),
  releaseDate: z.string().max(50).optional(),
  ctaUrl: z.string().url().or(z.literal('')).optional(),
  ctaLabel: z.string().max(80).optional(),
  tone: z.enum(['luxury', 'personal', 'direct', 'hype']).optional(),
})

export async function POST(request: NextRequest) {
  try {
    await requireAdminAuth()

    const payload = await request.json()
    const parsed = generateDraftSchema.safeParse(payload)

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'Invalid request payload',
          details: parsed.error.flatten(),
        },
        { status: 400 },
      )
    }

    const draft = await generateEmailDraft(parsed.data)

    return NextResponse.json({
      success: true,
      draft,
    })
  } catch (error) {
    console.error('[email-ai] Failed to generate email draft', error)

    if (error instanceof Error) {
      const errorWithStatus = error as Error & { statusCode?: number; status?: number }
      const apiStatus =
        typeof errorWithStatus.statusCode === 'number'
          ? errorWithStatus.statusCode
          : typeof errorWithStatus.status === 'number'
            ? errorWithStatus.status
            : null

      if (apiStatus && apiStatus >= 500) {
        return NextResponse.json(
          { error: `API Error: ${error.message}` },
          { status: 503 },
        )
      }

      return NextResponse.json(
        {
          error: error.message || 'Failed to generate email draft',
        },
        { status: 400 },
      )
    }

    return NextResponse.json(
      { error: 'Failed to generate email draft' },
      { status: 500 },
    )
  }
}
