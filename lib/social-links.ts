import type { SocialLinks } from '@/types'

const PLACEHOLDER_HOSTS = new Set([
  'spotify.com',
  'www.spotify.com',
  'music.apple.com',
  'www.youtube.com',
  'youtube.com',
  'instagram.com',
  'www.instagram.com',
  'twitter.com',
  'www.twitter.com',
  'x.com',
  'www.x.com',
  'tiktok.com',
  'www.tiktok.com',
  'soundcloud.com',
  'www.soundcloud.com',
])

function isPublicProfileUrl(value?: string) {
  if (!value) return false

  try {
    const url = new URL(value)
    const path = url.pathname.replace(/\/+$/, '')

    return !PLACEHOLDER_HOSTS.has(url.hostname) || path.length > 1
  } catch {
    return false
  }
}

export function getValidSocialLinks(socialLinks: SocialLinks) {
  return Object.entries(socialLinks).filter(([, url]) => isPublicProfileUrl(url))
}
