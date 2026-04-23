import type { UserProfile } from './get-display-name'
import { getDisplayName } from './get-display-name'

export type GreetingVariant = 'first-time' | 'returning' | 'none'

export type ConsultationGreeting = {
  eyebrow: string
  heading: string
  subtext: string
  primaryCtaLabel: string
  secondaryCtaLabel: string
  tertiaryCtaLabel?: string
  variant: GreetingVariant
  isPersonalized: boolean
}

function getGreetingState(userProfile: UserProfile) {
  const displayName = getDisplayName(userProfile)
  const isPersonalized = displayName !== null
  const isFirstTime = !userProfile.profile?.username?.trim()

  const variant: GreetingVariant = !isPersonalized
    ? 'none'
    : isFirstTime
      ? 'first-time'
      : 'returning'

  return {
    displayName,
    isPersonalized,
    isFirstTime,
    variant,
  }
}

/**
 * Fan Hub hero greeting (highest priority).
 */
export function getFanHubGreeting(
  userProfile: UserProfile,
): ConsultationGreeting {
  const { displayName, isPersonalized, isFirstTime, variant } =
    getGreetingState(userProfile)

  if (!isPersonalized) {
    return {
      eyebrow: 'EXCLUSIVE ACCESS',
      heading: 'Welcome to The Consultation.',
      subtext: 'Your private entrance into the album world begins here.',
      primaryCtaLabel: 'Start Experience',
      secondaryCtaLabel: 'Enter Lookbook',
      variant,
      isPersonalized: false,
    }
  }

  if (isFirstTime) {
    return {
      eyebrow: 'EXCLUSIVE ACCESS',
      heading: `Welcome to The Consultation, ${displayName}.`,
      subtext: 'Your private entrance into the album world begins here.',
      primaryCtaLabel: 'Start Experience',
      secondaryCtaLabel: 'Enter Lookbook',
      variant,
      isPersonalized: true,
    }
  }

  return {
    eyebrow: 'EXCLUSIVE ACCESS',
    heading: `Welcome back to The Consultation, ${displayName}.`,
    subtext: 'Your experience is waiting right where you left it.',
    primaryCtaLabel: 'Continue Experience',
    secondaryCtaLabel: 'Enter Album Book',
    variant,
    isPersonalized: true,
  }
}

/**
 * Main Consultation page greeting.
 */
export function getMainConsultationGreeting(
  userProfile: UserProfile,
): ConsultationGreeting {
  const { displayName, isPersonalized, isFirstTime, variant } =
    getGreetingState(userProfile)

  if (!isPersonalized) {
    return {
      eyebrow: 'PRIVATE PREMIERE',
      heading: 'Welcome to The Consultation.',
      subtext:
        'Unlock the full experience to enter the music, visuals, and lyrics.',
      primaryCtaLabel: 'Unlock Full Streaming',
      secondaryCtaLabel: 'Read More',
      variant,
      isPersonalized: false,
    }
  }

  if (isFirstTime) {
    return {
      eyebrow: 'PRIVATE PREMIERE',
      heading: `${displayName}, your consultation is ready.`,
      subtext:
        'Step into the music, the visuals, and the meaning behind the project.',
      primaryCtaLabel: 'Listen Now',
      secondaryCtaLabel: 'Enter Lookbook',
      tertiaryCtaLabel: 'Read Lyric Book',
      variant,
      isPersonalized: true,
    }
  }

  return {
    eyebrow: 'PRIVATE PREMIERE',
    heading: `Welcome back, ${displayName}.`,
    subtext: 'The Consultation is ready for you to continue.',
    primaryCtaLabel: 'Continue Experience',
    secondaryCtaLabel: 'Enter Lookbook',
    tertiaryCtaLabel: 'Enter Album Book',
    variant,
    isPersonalized: true,
  }
}

/**
 * Lookbook greeting.
 */
export function getLookbookGreeting(
  userProfile: UserProfile,
): ConsultationGreeting {
  const { displayName, isPersonalized, variant } = getGreetingState(userProfile)

  if (!isPersonalized) {
    return {
      eyebrow: 'VISUAL WORLD',
      heading: 'Enter the lookbook.',
      subtext:
        'Unlock access to view the full visual world of The Consultation.',
      primaryCtaLabel: 'Unlock Access',
      secondaryCtaLabel: 'Return to Consultation',
      variant,
      isPersonalized: false,
    }
  }

  return {
    eyebrow: 'VISUAL WORLD',
    heading: `Enter the lookbook, ${displayName}.`,
    subtext: 'A mapped visual journey through every chapter of The Consultation.',
    primaryCtaLabel: 'Start Visual Journey',
    secondaryCtaLabel: 'Read Lyric Book',
    variant,
    isPersonalized: true,
  }
}

/**
 * Lyric book greeting.
 */
export function getLyricBookGreeting(
  userProfile: UserProfile,
): ConsultationGreeting {
  const { displayName, isPersonalized, variant } = getGreetingState(userProfile)

  if (!isPersonalized) {
    return {
      eyebrow: 'LYRIC WORLD',
      heading: 'Read deeper.',
      subtext: 'Unlock access to enter the full lyric world of The Consultation.',
      primaryCtaLabel: 'Unlock Access',
      secondaryCtaLabel: 'Return to Consultation',
      variant,
      isPersonalized: false,
    }
  }

  return {
    eyebrow: 'LYRIC WORLD',
    heading: `Read deeper, ${displayName}.`,
    subtext:
      'Every lyric, every shift in tone, every piece of the story in one place.',
    primaryCtaLabel: 'Read Lyrics',
    secondaryCtaLabel: 'Enter Album Book',
    variant,
    isPersonalized: true,
  }
}

/**
 * Album book greeting.
 */
export function getAlbumBookGreeting(
  userProfile: UserProfile,
): ConsultationGreeting {
  const { displayName, isPersonalized, variant } = getGreetingState(userProfile)

  if (!isPersonalized) {
    return {
      eyebrow: 'ALBUM BOOK',
      heading: 'The full world is here.',
      subtext:
        'Unlock access to enter the complete Consultation book experience.',
      primaryCtaLabel: 'Unlock Access',
      secondaryCtaLabel: 'Return to Consultation',
      variant,
      isPersonalized: false,
    }
  }

  return {
    eyebrow: 'ALBUM BOOK',
    heading: `The full world is open, ${displayName}.`,
    subtext:
      'Music, visuals, meaning, and memory brought together as one complete experience.',
      primaryCtaLabel: 'Enter Album Book',
      secondaryCtaLabel: 'Listen Now',
      variant,
      isPersonalized: true,
    }
}
