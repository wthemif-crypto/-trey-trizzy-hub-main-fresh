import type { Metadata } from 'next'
import type { Release, Track } from '@/types'
import { RELEASE_COVER_ART } from '@/lib/data'
import { SITE_NAME, SITE_URL, absoluteUrl } from '@/lib/site-config'

type ReleaseSeoPayload = {
  canonicalPath: string
  canonicalUrl: string
  description: string
  imageUrl?: string
  title: string
}

function hasHttpProtocol(value: string) {
  return /^https?:\/\//i.test(value)
}

function getReleaseImageUrl(release: Release) {
  const image = release.coverArtUrl ?? RELEASE_COVER_ART[release.id]

  if (!image) return undefined
  return hasHttpProtocol(image) ? image : absoluteUrl(image)
}

function getReleaseCanonicalPath(releaseId: string) {
  return `/listen/${releaseId}`
}

function getReleaseDescription(release: Release) {
  const fallback = `Stream "${release.title}" by Trey Trizzy. Official release page with artwork, track details, and streaming links.`
  const description = release.description?.trim()

  if (!description) return fallback

  return description.toLowerCase().includes(release.title.toLowerCase())
    ? description
    : `Stream "${release.title}" by Trey Trizzy. ${description}`
}

function validateReleaseSeoPayload(release: Release, payload: ReleaseSeoPayload) {
  if (!release.title.trim()) {
    throw new Error(`Release SEO validation failed: release ${release.id} is missing a title.`)
  }

  if (!payload.title.toLowerCase().includes(release.title.toLowerCase())) {
    throw new Error(
      `Release SEO validation failed: metadata title "${payload.title}" does not include release title "${release.title}".`,
    )
  }

  if (!payload.description.toLowerCase().includes(release.title.toLowerCase())) {
    throw new Error(
      `Release SEO validation failed: metadata description for release "${release.title}" does not reference the release title.`,
    )
  }

  if (payload.canonicalUrl !== absoluteUrl(payload.canonicalPath)) {
    throw new Error(
      `Release SEO validation failed: canonical URL "${payload.canonicalUrl}" does not match canonical path "${payload.canonicalPath}".`,
    )
  }
}

function buildReleaseSeoPayload(release: Release): ReleaseSeoPayload {
  const payload = {
    canonicalPath: getReleaseCanonicalPath(release.id),
    canonicalUrl: absoluteUrl(getReleaseCanonicalPath(release.id)),
    description: getReleaseDescription(release),
    imageUrl: getReleaseImageUrl(release),
    title: `${release.title} | ${SITE_NAME}`,
  }

  validateReleaseSeoPayload(release, payload)
  return payload
}

function toIsoDate(value: Date) {
  return value.toISOString()
}

function toIsoDuration(seconds?: number) {
  if (!seconds || seconds <= 0) return undefined

  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const remainingSeconds = seconds % 60

  const parts = ['PT']
  if (hours > 0) parts.push(`${hours}H`)
  if (minutes > 0) parts.push(`${minutes}M`)
  if (remainingSeconds > 0 || parts.length === 1) parts.push(`${remainingSeconds}S`)

  return parts.join('')
}

function getSameAsLinks(release: Release) {
  return Object.values(release.streamingLinks).filter(
    (value): value is string => typeof value === 'string' && hasHttpProtocol(value),
  )
}

export function buildReleaseMetadata(release: Release): Metadata {
  const seo = buildReleaseSeoPayload(release)

  return {
    title: {
      absolute: seo.title,
    },
    description: seo.description,
    alternates: {
      canonical: seo.canonicalPath,
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: seo.canonicalUrl,
      siteName: SITE_NAME,
      locale: 'en_US',
      type: 'website',
      images: seo.imageUrl
        ? [
            {
              url: seo.imageUrl,
              alt: `${release.title} cover art`,
            },
          ]
        : undefined,
    },
    twitter: {
      card: seo.imageUrl ? 'summary_large_image' : 'summary',
      title: seo.title,
      description: seo.description,
      images: seo.imageUrl ? [seo.imageUrl] : undefined,
    },
    robots: {
      index: true,
      follow: true,
    },
    keywords: [
      release.title,
      `Trey Trizzy ${release.title}`,
      'Trey Trizzy',
      release.type,
      'Memphis music',
    ],
  }
}

export function buildReleaseStructuredData(release: Release, tracks: Track[]) {
  const seo = buildReleaseSeoPayload(release)
  const primaryTrack = tracks[0]

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'MusicRecording',
      '@id': `${seo.canonicalUrl}#music-recording`,
      url: seo.canonicalUrl,
      name: release.title,
      description: seo.description,
      datePublished: toIsoDate(release.releaseDate),
      duration: toIsoDuration(primaryTrack?.duration),
      image: seo.imageUrl,
      inAlbum: {
        '@type': 'MusicAlbum',
        name: release.title,
        albumReleaseType: release.type,
      },
      byArtist: {
        '@type': 'MusicGroup',
        name: SITE_NAME,
        url: SITE_URL,
      },
      sameAs: getSameAsLinks(release),
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': seo.canonicalUrl,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Listen',
          item: absoluteUrl('/listen'),
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: release.title,
          item: seo.canonicalUrl,
        },
      ],
    },
  ]
}
