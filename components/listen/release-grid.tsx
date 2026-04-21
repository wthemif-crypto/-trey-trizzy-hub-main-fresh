'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { PlatformLogo, getPlatformLabel } from '@/components/ui/platform-logo'
import type { ListenCatalogEntry, ListenCatalogPlatformLinks } from '@/lib/listen-catalog'
import { TREY_TRIZZY_STREAMING_PROFILES } from '@/lib/official-links'
import { cn } from '@/lib/utils'
import {
  ArrowUpRight,
  Disc3,
  Headphones,
  Music,
  Play,
  Radio,
} from 'lucide-react'
import { formatRuntimeLabel, formatTrackCount } from '@/lib/content-metadata'
import { trackPressPlay, trackChoosePlatform, trackPlatformPillClick } from '@/lib/analytics'

interface ReleaseGridProps {
  releases: ListenCatalogEntry[]
}

const PLATFORM_PRIORITY: (keyof ListenCatalogPlatformLinks)[] = [
  'spotify',
  'appleMusic',
  'youtubeMusic',
  'youtube',
  'amazonMusic',
  'tidal',
  'bandlab',
  'website',
]

export function ReleaseGrid({ releases }: ReleaseGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {releases.map((release) => (
        <ReleaseCard key={release.id} release={release} />
      ))}
    </div>
  )
}

function ReleaseCard({ release }: { release: ListenCatalogEntry }) {
  const platformLinks = getOrderedPlatformLinks(release.streamingLinks)
  const visiblePlatformLinks = platformLinks.slice(0, 3)
  const primaryPlatform = getPrimaryPlatformLink(release)
  const hiddenPlatformCount = Math.max(platformLinks.length - visiblePlatformLinks.length, 0)
  const runtimeLabel =
    typeof release.runtimeSeconds === 'number' && release.runtimeSeconds > 0
      ? formatRuntimeLabel(release.runtimeSeconds)
      : null
  const statusLabel = release.supportsLocalPlayback ? 'Play on Site' : 'Stream Now'
  const statusSummary = release.supportsLocalPlayback
    ? 'Signed-in playback available here'
    : 'Available on official platforms'
  const primaryCtaLabel = release.supportsLocalPlayback ? 'Press Play' : 'Choose a Platform'
  const secondaryCtaLabel = release.supportsLocalPlayback ? 'Also stream' : 'Open release'
  const discoveryCopy = getDiscoveryCopy(release)
  const featuredBadge = release.isFeatured ? 'Current Focus' : null
  const cardTagClasses =
    'block rounded-[1.75rem] outline-none transition-transform duration-300 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.985]'

  const mediaSurface = (
    <>
      <div
        className={cn(
          'relative aspect-square overflow-hidden rounded-[1.6rem] bg-secondary/70 ring-1 transition-all duration-500',
          release.supportsLocalPlayback
            ? 'ring-accent/25 shadow-[0_0_0_1px_rgba(196,158,95,0.04)] group-hover:ring-accent/40 group-hover:shadow-[0_30px_80px_-45px_rgba(196,158,95,0.35)]'
            : 'ring-white/10 group-hover:ring-white/20 group-hover:shadow-[0_28px_70px_-48px_rgba(255,255,255,0.18)]',
        )}
      >
        {release.coverArtUrl ? (
          <Image
            src={release.coverArtUrl}
            alt={`${release.title} cover art by Trey Trizzy`}
            fill
            className={cn(
              'object-cover transition-transform duration-700 ease-out',
              release.supportsLocalPlayback
                ? 'group-hover:scale-[1.05]'
                : 'group-hover:scale-[1.035]',
            )}
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-secondary to-black/80">
            <Music className="h-16 w-16 text-muted-foreground/15" />
          </div>
        )}

        <div
          className={cn(
            'absolute inset-0 bg-gradient-to-t transition-opacity duration-500',
            release.supportsLocalPlayback
              ? 'from-black/84 via-black/18 to-black/0 group-hover:opacity-95'
              : 'from-black/80 via-black/22 to-black/5 group-hover:opacity-100',
          )}
        />

        <div
          className={cn(
            'absolute inset-0 opacity-0 transition-opacity duration-500',
            release.supportsLocalPlayback
              ? 'bg-[radial-gradient(circle_at_28%_20%,rgba(196,158,95,0.22),transparent_48%)] group-hover:opacity-100'
              : 'bg-[radial-gradient(circle_at_28%_20%,rgba(255,255,255,0.08),transparent_46%)] group-hover:opacity-100',
          )}
        />

        <div className="absolute left-3 right-3 top-3 flex flex-wrap items-start justify-between gap-2 sm:left-4 sm:right-4 sm:top-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-white/15 bg-black/55 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur-md sm:text-[11px]">
              {release.type}
            </span>
            {featuredBadge ? (
              <span className="rounded-full border border-accent/35 bg-accent/18 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md sm:text-[11px]">
                {featuredBadge}
              </span>
            ) : null}
          </div>
          <span
            className={cn(
              'inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] backdrop-blur-md transition-all duration-300 sm:text-[11px]',
              release.supportsLocalPlayback
                ? 'border-accent/40 bg-accent/20 text-white shadow-[0_0_24px_rgba(196,158,95,0.12)] group-hover:border-accent/60 group-hover:bg-accent/28'
                : 'border-white/15 bg-black/55 text-white/90 group-hover:border-white/25 group-hover:bg-black/68',
            )}
          >
            {release.supportsLocalPlayback ? (
              <Headphones className="h-3.5 w-3.5" />
            ) : (
              <Radio className="h-3.5 w-3.5" />
            )}
            {statusLabel}
          </span>
        </div>

        {release.routeHref ? (
          <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-full border border-accent/25 bg-black/65 px-4 py-3 text-sm text-white/90 backdrop-blur-md transition-all duration-300 group-hover:border-accent/45 group-hover:bg-black/72 group-hover:shadow-[0_8px_32px_-12px_rgba(196,158,95,0.4)] sm:inset-x-4 sm:bottom-4">
            <span className="inline-flex items-center gap-2 font-medium">
              <Play className="h-4 w-4 fill-current" />
              Direct playback
            </span>
            <Headphones className="h-4 w-4 text-accent transition-transform duration-300 group-hover:scale-110" />
          </div>
        ) : primaryPlatform ? (
          <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-full border border-white/15 bg-black/65 px-4 py-3 text-sm text-white/90 backdrop-blur-md transition-all duration-300 group-hover:border-white/25 group-hover:bg-black/72 group-hover:shadow-[0_8px_32px_-12px_rgba(255,255,255,0.25)] sm:inset-x-4 sm:bottom-4">
            <span className="inline-flex items-center gap-2 font-medium">
              <PlatformLogo platform={primaryPlatform.platform} brand className="h-4 w-4" />
              {getPlatformLabel(primaryPlatform.platform)}
            </span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        ) : null}
      </div>
    </>
  )

  return (
    <article
      className={cn(
        'group overflow-hidden rounded-[2rem] border bg-black/30 p-4 shadow-[0_24px_80px_-48px_rgba(0,0,0,0.85)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.01] active:scale-[0.98] sm:p-6',
        release.supportsLocalPlayback
          ? 'border-accent/18 hover:border-accent/30 hover:bg-black/35'
          : 'border-border/35 hover:border-accent/20 hover:bg-black/34',
      )}
    >
      {release.routeHref ? (
        <Link href={release.routeHref} className={cardTagClasses}>
          {mediaSurface}
        </Link>
      ) : primaryPlatform ? (
        <a
          href={primaryPlatform.href}
          target="_blank"
          rel="noopener noreferrer"
          className={cardTagClasses}
        >
          {mediaSurface}
        </a>
      ) : (
        mediaSurface
      )}

      <div className="space-y-4 p-4 sm:space-y-5 sm:p-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-muted-foreground/75 sm:text-xs">
            <span>{release.releaseLabel}</span>
            {typeof release.trackCount === 'number' && release.trackCount > 0 && (
              <>
                <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
                <span>{formatTrackCount(release.trackCount)}</span>
              </>
            )}
            {runtimeLabel && (
              <>
                <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
                <span>{runtimeLabel}</span>
              </>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span
              className={cn(
                'inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em]',
                release.supportsLocalPlayback
                  ? 'border-accent/35 bg-accent/10 text-accent'
                  : 'border-border/50 bg-secondary/60 text-foreground/85',
              )}
            >
              {release.supportsLocalPlayback ? (
                <Headphones className="h-3.5 w-3.5" />
              ) : (
                <Radio className="h-3.5 w-3.5" />
              )}
              {statusLabel}
            </span>
            <span className="text-xs text-muted-foreground/70">{statusSummary}</span>
          </div>

          {release.routeHref ? (
            <Link
              href={release.routeHref}
              className="mt-3 block font-serif text-[1.8rem] font-bold italic leading-tight text-balance text-foreground transition-colors duration-300 hover:text-accent focus-visible:text-accent sm:text-3xl"
            >
              {release.title}
            </Link>
          ) : primaryPlatform ? (
            <a
              href={primaryPlatform.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 block font-serif text-[1.8rem] font-bold italic leading-tight text-balance text-foreground transition-colors duration-300 hover:text-accent focus-visible:text-accent sm:text-3xl"
            >
              {release.title}
            </a>
          ) : (
            <h3 className="mt-3 font-serif text-[1.8rem] font-bold italic leading-tight text-balance text-foreground sm:text-3xl">
              {release.title}
            </h3>
          )}

          <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted-foreground/82">
            {discoveryCopy}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {release.routeHref ? (
            <Button
              asChild
              size="lg"
              className="rounded-full bg-foreground text-background shadow-[0_18px_45px_-28px_rgba(255,255,255,0.65)] transition-all duration-300 hover:scale-[1.02] hover:opacity-95 active:scale-[0.98]"
            >
              <Link
                href={release.routeHref}
                onClick={() => trackPressPlay(release.localReleaseId || release.id, 'listen')}
              >
                <Disc3 className="mr-2 h-4 w-4" />
                {primaryCtaLabel}
              </Link>
            </Button>
          ) : primaryPlatform ? (
            <Button
              asChild
              size="lg"
              className="rounded-full bg-foreground text-background shadow-[0_18px_45px_-28px_rgba(255,255,255,0.65)] transition-all duration-300 hover:scale-[1.02] hover:opacity-95 active:scale-[0.98]"
            >
              <a
                href={primaryPlatform.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackChoosePlatform(release.localReleaseId || release.id, 'listen')}
              >
                <PlatformLogo platform={primaryPlatform.platform} brand className="mr-2 h-4 w-4" />
                {primaryCtaLabel}
              </a>
            </Button>
          ) : null}

          {release.routeHref && primaryPlatform ? (
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full border-border/40 bg-transparent transition-all duration-300 hover:scale-[1.02] hover:border-accent/30 hover:bg-accent/8 active:scale-[0.98]"
            >
              <a
                href={primaryPlatform.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackPlatformPillClick(primaryPlatform.platform, release.localReleaseId || release.id, 'listen')}
              >
                <PlatformLogo platform={primaryPlatform.platform} brand className="mr-2 h-4 w-4" />
                {secondaryCtaLabel}
              </a>
            </Button>
          ) : null}
        </div>

        {visiblePlatformLinks.length > 0 && (
          <div className="rounded-[1.25rem] border border-white/8 bg-white/[0.03] p-3 transition-colors duration-300 group-hover:border-white/12 group-hover:bg-white/[0.045]">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground/65">
              {release.supportsLocalPlayback ? 'Also Available On' : 'Official Platforms'}
            </p>
            <div className="flex flex-wrap gap-2">
              {visiblePlatformLinks.map((platform) => (
                <a
                  key={`${release.id}-${platform.platform}`}
                  href={platform.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackPlatformPillClick(platform.platform, release.localReleaseId || release.id, 'listen')}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border/40 bg-secondary/45 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/85 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:bg-accent/10 focus-visible:ring-2 focus-visible:ring-accent/30 active:scale-[0.98]"
                >
                  <PlatformLogo platform={platform.platform} brand className="h-3.5 w-3.5" />
                  {getPlatformLabel(platform.platform)}
                </a>
              ))}
              {hiddenPlatformCount > 0 && (
                <span className="inline-flex min-h-10 items-center rounded-full border border-border/30 bg-transparent px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground/70">
                  +{hiddenPlatformCount} more
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </article>
  )
}

function getDiscoveryCopy(release: ListenCatalogEntry) {
  if (release.isFeatured && release.supportsLocalPlayback) {
    return `Start here with ${release.title}, the current Trey Trizzy focus release, then move deeper into the catalog.`
  }

  if (release.supportsLocalPlayback) {
    return release.description
      ? release.description
      : `Step into ${release.title} with full on-site playback for signed-in listeners.`
  }

  return release.description
    ? release.description
    : `${release.title} is live across Trey Trizzy's official streaming platforms.`
}

function getOrderedPlatformLinks(links: ListenCatalogPlatformLinks) {
  return PLATFORM_PRIORITY.flatMap((platform) => {
    const href = links[platform]

    if (!href) {
      return []
    }

    return [{ platform, href }]
  })
}

function getPrimaryPlatformLink(release: ListenCatalogEntry) {
  const directAppleMusic = release.streamingLinks.appleMusic

  if (
    directAppleMusic &&
    directAppleMusic !== TREY_TRIZZY_STREAMING_PROFILES.appleMusic
  ) {
    return {
      platform: 'appleMusic' as const,
      href: directAppleMusic,
    }
  }

  const directYoutube = release.streamingLinks.youtube

  if (
    directYoutube &&
    directYoutube !== TREY_TRIZZY_STREAMING_PROFILES.youtube
  ) {
    return {
      platform: 'youtube' as const,
      href: directYoutube,
    }
  }

  return getOrderedPlatformLinks(release.streamingLinks)[0]
}
