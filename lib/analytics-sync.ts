/**
 * Analytics Sync Utilities
 *
 * Helpers for syncing engagement data from Vercel Analytics to the catalog prioritization system.
 *
 * WORKFLOW:
 * 1. Review Vercel Analytics dashboard for event data
 * 2. Count events per release over a time period (e.g., 7 or 14 days)
 * 3. Use these utilities to calculate engagement scores
 * 4. Update RELEASE_ENGAGEMENT_DATA in lib/engagement-data.ts
 * 5. Redeploy to apply new prioritization
 *
 * FUTURE: This could be automated via:
 * - A scheduled job that queries Vercel Analytics API
 * - A webhook triggered by analytics events
 * - A manual sync endpoint (admin-only)
 */

import {
  calculateEngagementScore,
  getEngagementLeaderboard,
  getDecayedEngagementScore,
} from '@/lib/engagement-data'

/**
 * Example workflow for manual analytics review:
 *
 * 1. Query Vercel Analytics dashboard:
 *    - Filter by date range (e.g., last 14 days)
 *    - Get counts for each event type per release:
 *      - press_play_click
 *      - choose_platform_click
 *      - platform_pill_click
 *
 * 2. Use prepareEngagementUpdate to calculate scores:
 *    const update = prepareEngagementUpdate({
 *      '1': { pressPlay: 24, choosePlatform: 8, platformPill: 15 },
 *      '2': { pressPlay: 12, choosePlatform: 18, platformPill: 22 },
 *    })
 *
 * 3. Review the output and copy engagement data to lib/engagement-data.ts
 */

export interface EventCounts {
  pressPlay: number
  choosePlatform: number
  platformPill: number
}

export interface EngagementUpdate {
  releaseId: string
  pressPlayClicks: number
  choosePlatformClicks: number
  platformPillClicks: number
  engagementScore: number
}

/**
 * Prepare engagement updates from raw analytics event counts
 *
 * This function takes event counts per release and calculates engagement scores.
 * Results can be reviewed before being committed to engagement-data.ts.
 */
export function prepareEngagementUpdate(
  eventsByRelease: Record<string, EventCounts>
): EngagementUpdate[] {
  return Object.entries(eventsByRelease)
    .map(([releaseId, events]) => ({
      releaseId,
      pressPlayClicks: events.pressPlay,
      choosePlatformClicks: events.choosePlatform,
      platformPillClicks: events.platformPill,
      engagementScore: calculateEngagementScore(
        events.pressPlay,
        events.choosePlatform,
        events.platformPill
      ),
    }))
    .sort((a, b) => b.engagementScore - a.engagementScore)
}

/**
 * Format engagement data for display or reporting
 */
export function formatEngagementReport(): string {
  const leaderboard = getEngagementLeaderboard()

  if (leaderboard.length === 0) {
    return 'No engagement data recorded yet.'
  }

  const header = 'Release Engagement Leaderboard\n' + '='.repeat(60)
  const rows = leaderboard.map((e, i) => {
    return `${i + 1}. Release ${e.releaseId}: ${e.engagementScore} pts ` +
      `(${e.pressPlayClicks} plays, ${e.choosePlatformClicks} platform, ${e.platformPillClicks} pills) ` +
      `[${e.lastUpdated}]`
  })

  return [header, ...rows].join('\n')
}

/**
 * Format engagement report WITH recency decay applied
 *
 * Shows both original score and decayed score side-by-side.
 * This helps visualize how the ranking will change after decay is applied.
 * Useful for reviewing catalog order changes before deployment.
 */
export function formatEngagementReportWithDecay(): string {
  const leaderboard = getEngagementLeaderboard()

  if (leaderboard.length === 0) {
    return 'No engagement data recorded yet.'
  }

  const header =
    'Release Engagement Leaderboard (with Recency Decay)\n' + '='.repeat(80)

  // Calculate all decayed scores for sorting
  const withDecay = leaderboard.map((e) => ({
    engagement: e,
    decayedScore: getDecayedEngagementScore(e.releaseId),
  }))

  // Sort by decayed score (descending) to show final catalog order
  const sorted = [...withDecay].sort((a, b) => b.decayedScore - a.decayedScore)

  const rows = sorted.map((item, i) => {
    const e = item.engagement
    const original = e.engagementScore
    const decayed = item.decayedScore
    const decay = original - decayed
    const decayPercent = ((decay / original) * 100).toFixed(1)

    return (
      `${i + 1}. Release ${e.releaseId}: ` +
      `${original} → ${decayed.toFixed(1)} ` +
      `(-${decayPercent}%) ` +
      `[${e.lastUpdated}]`
    )
  })

  return [header, '', ...rows].join('\n')
}

/**
 * MANUAL SYNC EXAMPLE:
 *
 * When you review Vercel Analytics and find:
 * - Release 1 (Oh My): 24 Press Play, 8 Choose Platform, 15 Platform Pills
 * - Release 2: 12 Press Play, 18 Choose Platform, 22 Platform Pills
 *
 * 1. Run: const updates = prepareEngagementUpdate({
 *      '1': { pressPlay: 24, choosePlatform: 8, platformPill: 15 },
 *      '2': { pressPlay: 12, choosePlatform: 18, platformPill: 22 },
 *    })
 *
 * 2. Review output:
 *    - Release 1: score 92
 *    - Release 2: score 51
 *
 * 3. Copy to lib/engagement-data.ts:
 *    export const RELEASE_ENGAGEMENT_DATA: Record<string, ReleaseEngagement> = {
 *      '1': {
 *        releaseId: '1',
 *        pressPlayClicks: 24,
 *        choosePlatformClicks: 8,
 *        platformPillClicks: 15,
 *        engagementScore: 92,
 *        lastUpdated: '2026-04-18',
 *      },
 *      '2': {
 *        releaseId: '2',
 *        pressPlayClicks: 12,
 *        choosePlatformClicks: 18,
 *        platformPillClicks: 22,
 *        engagementScore: 51,
 *        lastUpdated: '2026-04-18',
 *      },
 *    }
 *
 * 4. Commit and deploy
 * 5. Monitor catalog ordering changes
 */
