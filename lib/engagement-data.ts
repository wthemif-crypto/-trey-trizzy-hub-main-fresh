export interface ReleaseEngagement {
  releaseId: string
  pressPlayClicks: number
  choosePlatformClicks: number
  platformPillClicks: number
  engagementScore: number
  lastUpdated: string
}

export type ReleaseEngagementMap = Record<string, ReleaseEngagement>

/**
 * Static fallback used when the persistent engagement store is unavailable.
 * The automated Supabase-backed snapshot should normally supersede this.
 */
export const RELEASE_ENGAGEMENT_DATA: ReleaseEngagementMap = {}

export function calculateEngagementScore(
  pressPlayClicks: number,
  choosePlatformClicks: number,
  platformPillClicks: number,
): number {
  const score =
    pressPlayClicks * 3 +
    choosePlatformClicks * 1.5 +
    platformPillClicks * 0.5

  return Math.min(Math.round((score / 50) * 100), 100)
}

export function buildReleaseEngagementRecord(
  releaseId: string,
  pressPlayClicks: number,
  choosePlatformClicks: number,
  platformPillClicks: number,
  lastUpdated: string,
): ReleaseEngagement {
  return {
    releaseId,
    pressPlayClicks,
    choosePlatformClicks,
    platformPillClicks,
    engagementScore: calculateEngagementScore(
      pressPlayClicks,
      choosePlatformClicks,
      platformPillClicks,
    ),
    lastUpdated,
  }
}

export function getEngagementScore(
  releaseId: string,
  engagementMap: ReleaseEngagementMap = RELEASE_ENGAGEMENT_DATA,
): number {
  return engagementMap[releaseId]?.engagementScore ?? 0
}

export function applyRecencyDecay(baseScore: number, lastUpdated: string, now = new Date()): number {
  const lastUpdateDate = new Date(lastUpdated)

  if (Number.isNaN(lastUpdateDate.getTime())) {
    return baseScore
  }

  const daysSinceUpdate = (now.getTime() - lastUpdateDate.getTime()) / (1000 * 60 * 60 * 24)
  const weeksSinceUpdate = daysSinceUpdate / 7
  const decayFactor = Math.pow(0.97, Math.max(0, weeksSinceUpdate))
  const decayedScore = baseScore * decayFactor

  return Math.round(decayedScore * 10) / 10
}

export function getDecayedEngagementScore(
  releaseId: string,
  engagementMap: ReleaseEngagementMap = RELEASE_ENGAGEMENT_DATA,
  now = new Date(),
): number {
  const engagement = engagementMap[releaseId]

  if (!engagement) {
    return 0
  }

  return applyRecencyDecay(engagement.engagementScore, engagement.lastUpdated, now)
}

export function getReleaseEngagement(
  releaseId: string,
  engagementMap: ReleaseEngagementMap = RELEASE_ENGAGEMENT_DATA,
): ReleaseEngagement | undefined {
  return engagementMap[releaseId]
}

export function getEngagementLeaderboard(
  engagementMap: ReleaseEngagementMap = RELEASE_ENGAGEMENT_DATA,
): ReleaseEngagement[] {
  return Object.values(engagementMap).sort((a, b) => b.engagementScore - a.engagementScore)
}
