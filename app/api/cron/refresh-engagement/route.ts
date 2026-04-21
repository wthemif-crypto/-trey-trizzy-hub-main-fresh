import { NextResponse } from 'next/server'
import { refreshReleaseEngagementScores } from '@/lib/engagement-store'

export const runtime = 'nodejs'

function isAuthorized(request: Request) {
  const cronSecret = process.env.CRON_SECRET?.trim()

  if (!cronSecret) {
    return true
  }

  const authorization = request.headers.get('authorization')
  return authorization === `Bearer ${cronSecret}`
}

export async function GET(request: Request) {
  try {
    console.log('CRON HIT: /api/cron/refresh-engagement')

    if (!isAuthorized(request)) {
      console.log('Unauthorized cron request')
      return NextResponse.json({ ok: false, message: 'Unauthorized.' }, { status: 401 })
    }

    const url = new URL(request.url)
    const force = url.searchParams.get('force') === '1'
    console.log('Force flag:', force)

    console.log('Calling refreshReleaseEngagementScores...')
    const result = await refreshReleaseEngagementScores({ force })

    if (!result) {
      throw new Error('refreshReleaseEngagementScores returned no result')
    }

    console.log('Refresh completed')

    return NextResponse.json(result, { status: result.status || 200 })
  } catch (error) {
    console.error('refresh-engagement failed:', error)

    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : 'Unknown server error',
      },
      { status: 500 }
    )
  }
}