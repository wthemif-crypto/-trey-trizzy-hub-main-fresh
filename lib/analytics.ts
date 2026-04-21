import { track } from '@vercel/analytics'

export interface AnalyticsEvent {
  name: string
  properties?: Record<string, any>
}

export function trackEvent(event: AnalyticsEvent) {
  const { name, properties } = event

  // In development, log to console
  if (process.env.NODE_ENV === 'development') {
    console.log(`[Analytics] ${name}`, properties)
  } else {
    track(name, properties)
  }
}

// Predefined event types for music discovery
export const MUSIC_EVENTS = {
  PRESS_PLAY_CLICK: 'press_play_click',
  CHOOSE_PLATFORM_CLICK: 'choose_platform_click',
  PLATFORM_PILL_CLICK: 'platform_pill_click',
  RELEASE_INTERACTION: 'release_interaction',
} as const

type EngagementSection = 'home' | 'listen' | 'watch'

function sendEngagementEvent(
  eventName:
    | typeof MUSIC_EVENTS.PRESS_PLAY_CLICK
    | typeof MUSIC_EVENTS.CHOOSE_PLATFORM_CLICK
    | typeof MUSIC_EVENTS.PLATFORM_PILL_CLICK,
  payload: {
    releaseId: string
    section: EngagementSection
    platform?: string
  },
) {
  if (typeof window === 'undefined') {
    return
  }

  const body = JSON.stringify({
    eventName,
    releaseId: payload.releaseId,
    section: payload.section,
    platform: payload.platform,
    occurredAt: new Date().toISOString(),
  })

  try {
    if (navigator.sendBeacon) {
      const blob = new Blob([body], { type: 'application/json' })
      navigator.sendBeacon('/api/engagement/track', blob)
      return
    }
  } catch {
    // Fall back to fetch below.
  }

  void fetch('/api/engagement/track', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
    },
    body,
    keepalive: true,
  }).catch(() => {
    // Analytics writes should never interrupt the listening flow.
  })
}

export function trackPressPlay(releaseId: string, section: EngagementSection) {
  trackEvent({
    name: MUSIC_EVENTS.PRESS_PLAY_CLICK,
    properties: {
      releaseId,
      section,
      timestamp: new Date().toISOString(),
    },
  })

  sendEngagementEvent(MUSIC_EVENTS.PRESS_PLAY_CLICK, {
    releaseId,
    section,
  })
}

export function trackChoosePlatform(releaseId: string, section: EngagementSection) {
  trackEvent({
    name: MUSIC_EVENTS.CHOOSE_PLATFORM_CLICK,
    properties: {
      releaseId,
      section,
      timestamp: new Date().toISOString(),
    },
  })

  sendEngagementEvent(MUSIC_EVENTS.CHOOSE_PLATFORM_CLICK, {
    releaseId,
    section,
  })
}

export function trackPlatformPillClick(
  platform: string,
  releaseId: string,
  section: EngagementSection
) {
  trackEvent({
    name: MUSIC_EVENTS.PLATFORM_PILL_CLICK,
    properties: {
      platform,
      releaseId,
      section,
      timestamp: new Date().toISOString(),
    },
  })

  sendEngagementEvent(MUSIC_EVENTS.PLATFORM_PILL_CLICK, {
    platform,
    releaseId,
    section,
  })
}

export function trackReleaseInteraction(
  releaseId: string,
  action: 'view' | 'play' | 'share' | 'favorite',
  section: EngagementSection
) {
  trackEvent({
    name: MUSIC_EVENTS.RELEASE_INTERACTION,
    properties: {
      releaseId,
      action,
      section,
      timestamp: new Date().toISOString(),
    },
  })
}
