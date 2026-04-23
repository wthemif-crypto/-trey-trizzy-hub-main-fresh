/**
 * Campaign Timing Helper
 * 
 * Centralized logic for determining whether we're in pre-release or post-release
 * phase of The Consultation EP campaign. Ensures consistent, date-aware messaging
 * across the entire site without timezone bugs.
 * 
 * Release Date: April 23, 2026, 12:00 AM CT (UTC-5)
 */

/**
 * The canonical release date/time for The Consultation EP.
 * Using midnight CT to ensure consistency across all comparisons.
 */
const RELEASE_DATE_ISO = '2026-04-23T05:00:00Z' // Midnight CT in UTC
const RELEASE_DATE_UNIX = new Date(RELEASE_DATE_ISO).getTime()

/**
 * Determine if we're currently in the pre-release phase.
 * Pre-release: Before April 23, 2026, 12:00 AM CT
 * Post-release: April 23, 2026, 12:00 AM CT and after
 */
export function isPreRelease(): boolean {
  const now = Date.now()
  return now < RELEASE_DATE_UNIX
}

/**
 * Get the appropriate campaign phase label for UI/messaging.
 */
export function getCampaignPhase(): 'pre-release' | 'post-release' {
  return isPreRelease() ? 'pre-release' : 'post-release'
}

/**
 * Get the release date as an ISO string for consistency.
 */
export function getReleaseDateISO(): string {
  return RELEASE_DATE_ISO
}

/**
 * Get the release date as a Unix timestamp for comparisons.
 */
export function getReleaseDateUnix(): number {
  return RELEASE_DATE_UNIX
}

/**
 * Get pre-release countdown messaging (shows "April 23" or "Coming soon")
 * Used before release date.
 */
export function getPreReleaseText(): string {
  return 'April 23, 2026'
}

/**
 * Get the next release field value based on campaign phase.
 * This is used in the /latest page snapshot.
 */
export function getNextReleaseSnapshot(): {
  label: string
  value: string
} {
  if (isPreRelease()) {
    return {
      label: 'Next up',
      value: 'The Consultation | April 23, 2026',
    }
  } else {
    return {
      label: 'Latest',
      value: 'The Consultation | Out now',
    }
  }
}

/**
 * Get the press angle for "more music coming" based on campaign phase.
 * This is used in the /latest page pressAngles array.
 */
export function getMoreMusicComingAngle(): {
  title: string
  description: string
} {
  if (isPreRelease()) {
    return {
      title: 'More music coming',
      description:
        '"Oh My" is just the start. The Consultation EP drops April 23, 2026.',
    }
  } else {
    return {
      title: 'New EP available',
      description:
        '"Oh My" introduced the era. The Consultation EP is now available across all platforms.',
    }
  }
}

/**
 * Get the next release description/note based on campaign phase.
 * This is used on the /latest page in the "Next Up" card section.
 */
export function getNextReleaseNote(): string {
  if (isPreRelease()) {
    return `"Oh My" functions as the opening move, while The Consultation gives the broader campaign room to expand on April 23, 2026.`
  } else {
    return `"Oh My" was the opening move. The Consultation is the full campaign, available now across all platforms.`
  }
}

/**
 * Get the next release type and date for display.
 * Used in the "Next Up" card on /latest.
 */
export function getNextReleaseInfo(): {
  type: string
  releaseDate: string
} {
  if (isPreRelease()) {
    return {
      type: 'EP',
      releaseDate: 'April 23, 2026',
    }
  } else {
    return {
      type: 'EP',
      releaseDate: 'Out now',
    }
  }
}

/**
 * Get promo banner/modal text based on campaign phase.
 * Pre-release shows countdown messaging.
 * Post-release shows "now available" messaging.
 */
export function getPromoMessaging(): {
  bannerText: string
  modalHeadline: string
  modalSubtext: string
  ctaText: string
  showCountdown: boolean
} {
  if (isPreRelease()) {
    return {
      bannerText: 'The Consultation — New EP drops April 23',
      modalHeadline: 'New EP Coming',
      modalSubtext: 'The Consultation drops April 23.',
      ctaText: 'Coming April 23',
      showCountdown: true,
    }
  } else {
    return {
      bannerText: 'The Consultation — New EP available now',
      modalHeadline: 'New EP Available',
      modalSubtext: 'The Consultation is out now.',
      ctaText: 'Stream now',
      showCountdown: false,
    }
  }
}

/**
 * Get the intro section description from latest campaign.
 * Context: The section that mentions what "Oh My" leads into.
 */
export function getLatestIntroContext(): string {
  if (isPreRelease()) {
    return 'If "Oh My" is your entry point, the next move is simple: stream the record, watch the visual, or step into Fan Access before the next era opens wider.'
  } else {
    return 'If "Oh My" was your entry point, explore the full Consultation era: stream the EP, watch the visual, or step into Fan Access for exclusive access.'
  }
}
