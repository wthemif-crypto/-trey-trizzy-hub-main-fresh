import 'server-only'

import {
  buildReleaseEngagementRecord,
  RELEASE_ENGAGEMENT_DATA,
  type ReleaseEngagementMap,
} from '@/lib/engagement-data'
import { createAdminClient } from '@/lib/supabase/admin'

export const ENGAGEMENT_REFRESH_INTERVAL_DAYS = 14

export const TRACKED_ENGAGEMENT_EVENTS = [
  'press_play_click',
  'choose_platform_click',
  'platform_pill_click',
] as const

export type TrackedEngagementEvent = (typeof TRACKED_ENGAGEMENT_EVENTS)[number]
export type EngagementSection = 'home' | 'listen' | 'watch'

export interface EngagementEventPayload {
  eventName: TrackedEngagementEvent
  releaseId: string
  section: EngagementSection
  platform?: string
  occurredAt?: string
}

type ReleaseEngagementScoreRow = {
  release_key: string
  press_play_clicks: number
  choose_platform_clicks: number
  platform_pill_clicks: number
  engagement_score: number
  last_refreshed_at: string
}

type ReleaseEngagementEventRow = {
  release_key: string
  event_name: TrackedEngagementEvent
}

type RefreshRunRow = {
  id: number
  finished_at: string | null
  status: 'running' | 'success' | 'failed' | 'skipped'
}

function hasUsableSupabaseError(
  error: { message?: string; details?: string; hint?: string; code?: string } | null,
) {
  if (!error) return false

  const readableParts = [
    error.message,
    error.details,
    error.hint,
    error.code,
  ].filter((value): value is string => typeof value === 'string' && value.trim().length > 0)

  return readableParts.length > 0
}

function isTrackedEngagementEvent(value: string): value is TrackedEngagementEvent {
  return TRACKED_ENGAGEMENT_EVENTS.includes(value as TrackedEngagementEvent)
}

function getStaticFallbackSnapshot() {
  return RELEASE_ENGAGEMENT_DATA
}

export async function getPersistedReleaseEngagement(): Promise<ReleaseEngagementMap> {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY || !process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return getStaticFallbackSnapshot()
  }

  try {
    const supabase = createAdminClient()
    const { data, error } = await supabase
      .from('release_engagement_scores')
      .select(
        'release_key, press_play_clicks, choose_platform_clicks, platform_pill_clicks, engagement_score, last_refreshed_at',
      )

    if (error) {
      return getStaticFallbackSnapshot()
    }

    return (data ?? []).reduce<ReleaseEngagementMap>((map, row) => {
      const typedRow = row as ReleaseEngagementScoreRow

      map[typedRow.release_key] = {
        releaseId: typedRow.release_key,
        pressPlayClicks: typedRow.press_play_clicks,
        choosePlatformClicks: typedRow.choose_platform_clicks,
        platformPillClicks: typedRow.platform_pill_clicks,
        engagementScore: typedRow.engagement_score,
        lastUpdated: typedRow.last_refreshed_at,
      }

      return map
    }, {})
  } catch (error) {
    console.error('[engagement] Failed to connect to persisted score store', error)
    return getStaticFallbackSnapshot()
  }
}

export async function recordReleaseEngagementEvent(payload: EngagementEventPayload) {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY || !process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return { ok: false as const, reason: 'missing-env' as const }
  }

  if (!payload.releaseId || !payload.section || !isTrackedEngagementEvent(payload.eventName)) {
    return { ok: false as const, reason: 'invalid-payload' as const }
  }

  try {
    const supabase = createAdminClient()
    const { error } = await supabase.from('release_engagement_events').insert({
      release_key: payload.releaseId,
      event_name: payload.eventName,
      section: payload.section,
      platform: payload.platform ?? '',
      occurred_at: payload.occurredAt ?? new Date().toISOString(),
      metadata: {},
    })

    if (error) {
      console.error('[engagement] Failed to record event', error)
      return { ok: false as const, reason: 'db-error' as const }
    }

    return { ok: true as const }
  } catch (error) {
    console.error('[engagement] Failed to write event', error)
    return { ok: false as const, reason: 'exception' as const }
  }
}

async function getLatestRefreshRun() {
  const supabase = createAdminClient()
  const { data, error } = await supabase
    .from('release_engagement_refresh_runs')
    .select('id, finished_at, status')
    .order('id', { ascending: false })
    .limit(1)
    .maybeSingle()

  if (error) {
    console.error('[engagement] Failed to inspect refresh runs', error)
    return null
  }

  return (data as RefreshRunRow | null) ?? null
}

function shouldRefreshFromLatestRun(latestRun: RefreshRunRow | null, intervalDays: number) {
  if (!latestRun || latestRun.status !== 'success' || !latestRun.finished_at) {
    return true
  }

  const lastRefresh = new Date(latestRun.finished_at)
  const daysSinceRefresh = (Date.now() - lastRefresh.getTime()) / (1000 * 60 * 60 * 24)

  return daysSinceRefresh >= intervalDays
}

export async function refreshReleaseEngagementScores(options?: {
  force?: boolean
  lookbackDays?: number
}) {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY || !process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return {
      ok: false as const,
      status: 500,
      message: 'Missing SUPABASE_SERVICE_ROLE_KEY or NEXT_PUBLIC_SUPABASE_URL.',
    }
  }

  const force = options?.force ?? false
  const lookbackDays = options?.lookbackDays ?? ENGAGEMENT_REFRESH_INTERVAL_DAYS
  const supabase = createAdminClient()
  const latestRun = await getLatestRefreshRun()

  if (!force && !shouldRefreshFromLatestRun(latestRun, lookbackDays)) {
    console.info('[engagement] Refresh skipped because the latest successful run is still fresh.')

    return {
      ok: true as const,
      status: 200,
      skipped: true as const,
      message: 'Engagement refresh skipped because the last successful run is newer than 14 days.',
    }
  }

  const { data: runInsert, error: runInsertError } = await supabase
    .from('release_engagement_refresh_runs')
    .insert({
      status: 'running',
      started_at: new Date().toISOString(),
      lookback_days: lookbackDays,
      force_run: force,
      message: force ? 'Forced refresh requested.' : 'Scheduled refresh started.',
    })
    .select('id')
    .single()

  if (runInsertError) {
    console.error('[engagement] Failed to create refresh run record', runInsertError)

    return {
      ok: false as const,
      status: 500,
      message: 'Could not start the engagement refresh run.',
    }
  }

  const runId = runInsert.id as number

  try {
    const windowEnd = new Date()
    const windowStart = new Date(windowEnd.getTime() - lookbackDays * 24 * 60 * 60 * 1000)

    const { data: rawEvents, error: eventsError } = await supabase
      .from('release_engagement_events')
      .select('release_key, event_name')
      .gte('occurred_at', windowStart.toISOString())
      .lte('occurred_at', windowEnd.toISOString())

    if (eventsError) {
      throw eventsError
    }

    const eventRows = (rawEvents ?? []) as ReleaseEngagementEventRow[]
    const eventsByRelease = eventRows.reduce<
      Record<
        string,
        {
          pressPlayClicks: number
          choosePlatformClicks: number
          platformPillClicks: number
        }
      >
    >((map, row) => {
      const current = map[row.release_key] ?? {
        pressPlayClicks: 0,
        choosePlatformClicks: 0,
        platformPillClicks: 0,
      }

      if (row.event_name === 'press_play_click') {
        current.pressPlayClicks += 1
      } else if (row.event_name === 'choose_platform_click') {
        current.choosePlatformClicks += 1
      } else if (row.event_name === 'platform_pill_click') {
        current.platformPillClicks += 1
      }

      map[row.release_key] = current
      return map
    }, {})

    const refreshedAt = windowEnd.toISOString()
    const scoreRows = Object.entries(eventsByRelease).map(([releaseKey, counts]) => {
      const record = buildReleaseEngagementRecord(
        releaseKey,
        counts.pressPlayClicks,
        counts.choosePlatformClicks,
        counts.platformPillClicks,
        refreshedAt,
      )

      return {
        release_key: releaseKey,
        press_play_clicks: record.pressPlayClicks,
        choose_platform_clicks: record.choosePlatformClicks,
        platform_pill_clicks: record.platformPillClicks,
        engagement_score: record.engagementScore,
        last_refreshed_at: refreshedAt,
        window_started_at: windowStart.toISOString(),
        window_ended_at: refreshedAt,
        updated_at: refreshedAt,
      }
    })

    const { data: existingRows, error: existingError } = await supabase
      .from('release_engagement_scores')
      .select('release_key')

    if (existingError) {
      throw existingError
    }

    const existingKeys = new Set((existingRows ?? []).map((row) => row.release_key as string))
    const nextKeys = new Set(scoreRows.map((row) => row.release_key))
    const staleKeys = [...existingKeys].filter((key) => !nextKeys.has(key))

    if (scoreRows.length > 0) {
      const { error: upsertError } = await supabase
        .from('release_engagement_scores')
        .upsert(scoreRows, { onConflict: 'release_key' })

      if (upsertError) {
        throw upsertError
      }
    }

    if (staleKeys.length > 0) {
      const { error: deleteStaleError } = await supabase
        .from('release_engagement_scores')
        .delete()
        .in('release_key', staleKeys)

      if (deleteStaleError) {
        throw deleteStaleError
      }
    }

    if (scoreRows.length === 0 && existingKeys.size > 0) {
      const { error: clearError } = await supabase
        .from('release_engagement_scores')
        .delete()
        .in('release_key', [...existingKeys])

      if (clearError) {
        throw clearError
      }
    }

    const successMessage = `Refreshed ${scoreRows.length} release score(s) from ${eventRows.length} engagement event(s).`

    await supabase
      .from('release_engagement_refresh_runs')
      .update({
        status: 'success',
        finished_at: new Date().toISOString(),
        processed_events: eventRows.length,
        releases_scored: scoreRows.length,
        message: successMessage,
      })
      .eq('id', runId)

    console.info(`[engagement] ${successMessage}`)

    return {
      ok: true as const,
      status: 200,
      skipped: false as const,
      message: successMessage,
      processedEvents: eventRows.length,
      releasesScored: scoreRows.length,
      windowStartedAt: windowStart.toISOString(),
      windowEndedAt: windowEnd.toISOString(),
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown refresh failure.'

    await supabase
      .from('release_engagement_refresh_runs')
      .update({
        status: 'failed',
        finished_at: new Date().toISOString(),
        message,
      })
      .eq('id', runId)

    console.error('[engagement] Refresh failed', error)

    return {
      ok: false as const,
      status: 500,
      message,
    }
  }
}
