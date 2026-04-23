import { artist, siteSettings as staticSettings } from '@/lib/data'
import {
  OFFICIAL_TREY_TRIZZY_YOUTUBE_CHANNEL_URL,
  TREY_TRIZZY_SOCIAL_LINKS,
  TREY_TRIZZY_STREAMING_PROFILES,
} from '@/lib/official-links'
import { latestCampaign } from '@/lib/latest-campaign'

export type AdminSiteSettingsRecord = {
  id?: string
  site_title: string
  artist_name: string
  artist_bio: string
  short_bio: string
  location: string
  profile_image: string | null
  hero_image: string | null
  social_links: Record<string, string>
  contact_email: string | null
  newsletter_enabled: boolean
  meta_description: string
  hero_headline: string
  hero_subheadline: string
  newsletter_headline: string
  newsletter_description: string
  footer_text: string
  featured_release_id: string | null
  maintenance_mode: boolean
}

export const ADMIN_SOCIAL_PLATFORMS = [
  { key: 'instagram', label: 'Instagram', placeholder: 'https://instagram.com/...' },
  { key: 'twitter', label: 'Twitter / X', placeholder: 'https://twitter.com/...' },
  { key: 'tiktok', label: 'TikTok', placeholder: 'https://tiktok.com/@...' },
  { key: 'youtube', label: 'YouTube', placeholder: 'https://youtube.com/@...' },
  { key: 'spotify', label: 'Spotify', placeholder: 'https://open.spotify.com/artist/...' },
  { key: 'apple_music', label: 'Apple Music', placeholder: 'https://music.apple.com/...' },
  { key: 'website', label: 'Website', placeholder: 'https://www.treytrizzy.com' },
  { key: 'facebook', label: 'Facebook', placeholder: 'https://facebook.com/...' },
  { key: 'snapchat', label: 'Snapchat', placeholder: 'https://www.snapchat.com/add/...' },
] as const

export const DEFAULT_ADMIN_SITE_SETTINGS: AdminSiteSettingsRecord = {
  site_title: staticSettings.seoTitle || 'Trey Trizzy | Official Website',
  artist_name: staticSettings.artistName || 'Trey Trizzy',
  artist_bio: artist.bio,
  short_bio: staticSettings.tagline || 'Sound without boundaries',
  location: artist.location || 'Memphis, TN',
  profile_image: null,
  hero_image: null,
  social_links: {
    instagram: TREY_TRIZZY_SOCIAL_LINKS.instagram || 'https://instagram.com/officialtreytrizzy',
    tiktok: TREY_TRIZZY_SOCIAL_LINKS.tiktok || 'https://www.tiktok.com/@officialtreytrizzy',
    youtube: TREY_TRIZZY_SOCIAL_LINKS.youtube || OFFICIAL_TREY_TRIZZY_YOUTUBE_CHANNEL_URL,
    spotify: TREY_TRIZZY_STREAMING_PROFILES.spotify || 'https://open.spotify.com/artist/4tb0LivtE8bhyWV0eBkaiq',
    apple_music: TREY_TRIZZY_STREAMING_PROFILES.appleMusic || 'https://music.apple.com/us/artist/trey-trizzy/1791117518',
    website: TREY_TRIZZY_STREAMING_PROFILES.website || latestCampaign.contact.website,
    facebook: TREY_TRIZZY_SOCIAL_LINKS.facebook || 'https://www.facebook.com/officialtreytrizzy',
    snapchat: TREY_TRIZZY_SOCIAL_LINKS.snapchat || 'https://www.snapchat.com/add/trey-trizzy',
  },
  contact_email: latestCampaign.contact.email,
  newsletter_enabled: true,
  meta_description:
    staticSettings.seoDescription ||
    'Official website of Trey Trizzy, a Memphis independent artist creating Trap R&B, Utility Music™, and The Human Standard™.',
  hero_headline: 'Artist world. Personal lane.',
  hero_subheadline:
    'Official releases, official music videos, visuals, and the latest chapter of the Trey Trizzy sound.',
  newsletter_headline: 'Stay close to the next move',
  newsletter_description: 'Be first for new music, official drops, and direct Trey Trizzy updates.',
  footer_text: 'Trey Trizzy | Memphis independent artist | Trap R&B | Utility Music™ | The Human Standard™',
  featured_release_id: staticSettings.featuredReleaseId || '1',
  maintenance_mode: staticSettings.maintenanceMode ?? false,
}

function withFallbackString(value: string | null | undefined, fallback: string) {
  return typeof value === 'string' && value.trim() ? value : fallback
}

export function mergeAdminSiteSettings(
  settings?: Partial<AdminSiteSettingsRecord> | null,
): AdminSiteSettingsRecord {
  const mergedSocialLinks = Object.fromEntries(
    Object.entries({
      ...DEFAULT_ADMIN_SITE_SETTINGS.social_links,
      ...(settings?.social_links ?? {}),
    }).map(([key, value]) => [
      key,
      withFallbackString(value, DEFAULT_ADMIN_SITE_SETTINGS.social_links[key] || ''),
    ]),
  )

  return {
    ...DEFAULT_ADMIN_SITE_SETTINGS,
    ...settings,
    site_title: withFallbackString(settings?.site_title, DEFAULT_ADMIN_SITE_SETTINGS.site_title),
    artist_name: withFallbackString(settings?.artist_name, DEFAULT_ADMIN_SITE_SETTINGS.artist_name),
    artist_bio: withFallbackString(settings?.artist_bio, DEFAULT_ADMIN_SITE_SETTINGS.artist_bio),
    short_bio: withFallbackString(settings?.short_bio, DEFAULT_ADMIN_SITE_SETTINGS.short_bio),
    location: withFallbackString(settings?.location, DEFAULT_ADMIN_SITE_SETTINGS.location),
    contact_email: withFallbackString(
      settings?.contact_email,
      DEFAULT_ADMIN_SITE_SETTINGS.contact_email || '',
    ),
    meta_description: withFallbackString(
      settings?.meta_description,
      DEFAULT_ADMIN_SITE_SETTINGS.meta_description,
    ),
    hero_headline: withFallbackString(
      settings?.hero_headline,
      DEFAULT_ADMIN_SITE_SETTINGS.hero_headline,
    ),
    hero_subheadline: withFallbackString(
      settings?.hero_subheadline,
      DEFAULT_ADMIN_SITE_SETTINGS.hero_subheadline,
    ),
    newsletter_headline: withFallbackString(
      settings?.newsletter_headline,
      DEFAULT_ADMIN_SITE_SETTINGS.newsletter_headline,
    ),
    newsletter_description: withFallbackString(
      settings?.newsletter_description,
      DEFAULT_ADMIN_SITE_SETTINGS.newsletter_description,
    ),
    footer_text: withFallbackString(settings?.footer_text, DEFAULT_ADMIN_SITE_SETTINGS.footer_text),
    featured_release_id: withFallbackString(
      settings?.featured_release_id,
      DEFAULT_ADMIN_SITE_SETTINGS.featured_release_id || '1',
    ),
    social_links: mergedSocialLinks,
    newsletter_enabled: settings?.newsletter_enabled ?? DEFAULT_ADMIN_SITE_SETTINGS.newsletter_enabled,
    maintenance_mode: settings?.maintenance_mode ?? DEFAULT_ADMIN_SITE_SETTINGS.maintenance_mode,
  }
}
