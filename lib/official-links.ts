import type { SocialLinks, StreamingLinks } from '@/types'

export const OFFICIAL_TREY_TRIZZY_YOUTUBE_CHANNEL_URL =
  'https://www.youtube.com/@officialtreytrizzy'

export type OfficialStreamingProfiles = StreamingLinks & {
  website: string
}

export const TREY_TRIZZY_STREAMING_PROFILES: OfficialStreamingProfiles = {
  website: 'https://www.treytrizzy.com/',
  spotify: 'https://open.spotify.com/artist/4tb0LivtE8bhyWV0eBkaiq',
  appleMusic: 'https://music.apple.com/us/artist/trey-trizzy/1791117518',
  amazonMusic: 'https://music.amazon.com/artists/B00NJMUWI6/trey-trizzy',
  tidal: 'https://tidal.com/artist/6007693',
  youtube: 'https://www.youtube.com/@OfficialTreyTrizzy',
  youtubeMusic: 'https://music.youtube.com/channel/UCKa-HHB4bRe-_7m4OoVqwVA',
  bandlab: 'https://www.bandlab.com/treytrizzy',
}

export const THE_CONSULTATION = {
  title: 'The Consultation',
  coverImage: '/images/releases/the-consultation.jpeg',
} as const

export type OfficialSocialProfile = {
  platform: string
  label: string
  handle?: string
  href?: string
  note?: string
}

export const TREY_TRIZZY_SOCIAL_PROFILES: OfficialSocialProfile[] = [
  {
    platform: 'instagram',
    label: 'Instagram',
    handle: '@officialtreytrizzy',
    href: 'https://instagram.com/officialtreytrizzy',
  },
  {
    platform: 'tiktok',
    label: 'TikTok',
    handle: '@officialtreytrizzy',
    href: 'https://www.tiktok.com/@officialtreytrizzy',
  },
  {
    platform: 'youtube',
    label: 'YouTube',
    handle: '@officialtreytrizzy',
    href: 'https://www.youtube.com/@officialtreytrizzy',
  },
  {
    platform: 'snapchat',
    label: 'Snapchat',
    handle: 'trey-trizzy',
    href: 'https://www.snapchat.com/add/trey-trizzy',
  },
  {
    platform: 'bandlab',
    label: 'BandLab',
    href: 'https://www.bandlab.com/treytrizzy',
  },
  {
    platform: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/officialtreytrizzy',
  },
]

const SOCIAL_LINK_KEYS = new Set<keyof SocialLinks>([
  'spotify',
  'appleMusic',
  'soundcloud',
  'youtube',
  'instagram',
  'twitter',
  'tiktok',
  'facebook',
  'snapchat',
  'website',
])

export const TREY_TRIZZY_SOCIAL_LINKS: SocialLinks = TREY_TRIZZY_SOCIAL_PROFILES.reduce<SocialLinks>(
  (links, profile) => {
    const socialKey = profile.platform as keyof SocialLinks

    if (profile.href && SOCIAL_LINK_KEYS.has(socialKey)) {
      links[socialKey] = profile.href
    }

    return links
  },
  {}
)

export const getLinkedSocialProfiles = () =>
  TREY_TRIZZY_SOCIAL_PROFILES.filter((profile) => Boolean(profile.href))

export const getMissingSocialProfiles = () =>
  TREY_TRIZZY_SOCIAL_PROFILES.filter((profile) => !profile.href)

function formatHandleFromUrl(platform: string, href?: string) {
  if (!href) {
    return null
  }

  try {
    const url = new URL(href)
    const segments = url.pathname.split('/').filter(Boolean)

    if (platform === 'website') {
      return url.hostname.replace(/^www\./, '')
    }

    if (segments.length === 0) {
      return null
    }

    const lastSegment = segments[segments.length - 1]
    const username = lastSegment.startsWith('@') ? lastSegment : `@${lastSegment}`

    if (platform === 'snapchat' || platform === 'bandlab') {
      return lastSegment
    }

    return username
  } catch {
    return null
  }
}

export function getSocialHandle(platform: string, href?: string) {
  const matchedProfile = TREY_TRIZZY_SOCIAL_PROFILES.find((profile) => profile.platform === platform)

  return matchedProfile?.handle ?? formatHandleFromUrl(platform, href) ?? matchedProfile?.label ?? 'Official'
}
