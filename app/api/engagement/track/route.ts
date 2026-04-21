import { NextResponse } from 'next/server'
import {
  recordReleaseEngagementEvent,
  TRACKED_ENGAGEMENT_EVENTS,
  type EngagementSection,
  type TrackedEngagementEvent,
} from '@/lib/engagement-store'

export const runtime = 'nodejs'

interface TrackEngagementRequestBody {
  eventName?: string
  releaseId?: string
  section?: string
  platform?: string
  occurredAt?: string
}

function isEngagementSection(value: string): value is EngagementSection {
  return value === 'home' || value === 'listen' || value === 'watch'
}

function isTrackedEvent(value: string): value is TrackedEngagementEvent {
  return TRACKED_ENGAGEMENT_EVENTS.includes(value as TrackedEngagementEvent)
}

export async function POST(request: Request) {
  try {
    console.log('[engagement] POST hit')

    const body = (await request.json()) as TrackEngagementRequestBody
    console.log('[engagement] body received', body)

    if (
      !body.releaseId ||
      !body.eventName ||
      !body.section ||
      !isTrackedEvent(body.eventName) ||
      !isEngagementSection(body.section)
    ) {
      console.log('[engagement] invalid payload')
      return NextResponse.json(
        { ok: false, message: 'Invalid engagement payload.' },
        { status: 400 },
      )
    }

    console.log('[engagement] calling recordReleaseEngagementEvent')

    const result = await recordReleaseEngagementEvent({
      eventName: body.eventName,
      releaseId: body.releaseId,
      section: body.section,
      platform: body.platform,
      occurredAt: body.occurredAt,
    })

    console.log('[engagement] recordReleaseEngagementEvent result', result)

    if (!result) {
      console.error('[engagement] no result returned from recordReleaseEngagementEvent')
      return NextResponse.json(
        { ok: false, message: 'Could not persist engagement event.' },
        { status: 500 },
      )
    }

    if (!result.ok && result.reason !== 'missing-env') {
      console.error('[engagement] persistence failed', result)
      return NextResponse.json(
        { ok: false, message: 'Could not persist engagement event.' },
        { status: 500 },
      )
    }

    return new NextResponse(null, { status: 204 })
  } catch (error) {
    console.error('[engagement] Invalid tracking request', error)

    return NextResponse.json(
      { ok: false, message: 'Invalid request body.' },
      { status: 400 },
    )
  }
}