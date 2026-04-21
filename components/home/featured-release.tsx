'use client'

import Link from 'next/link'
import Image from 'next/image'
import { formatRuntimeLabel } from '@/lib/content-metadata'
import type { ListenCatalogEntry } from '@/lib/listen-catalog'
import { Music, Play, Radio } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PlatformLogo } from '@/components/ui/platform-logo'
import { SectionHeader } from '@/components/ui/section-header'
import { trackPressPlay, trackChoosePlatform, trackPlatformPillClick } from '@/lib/analytics'

function safeUrl(url?: string) {
  if (!url) return null

  try {
    const parsed = new URL(url)
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return url
    }
    return null
  } catch {
    return null
  }
}

interface FeaturedReleaseProps {
  release?: ListenCatalogEntry
}

function getPrimaryStreamingLink(release: ListenCatalogEntry) {
  return safeUrl(release.streamingLinks.appleMusic)
    ?? safeUrl(release.streamingLinks.spotify)
    ?? safeUrl(release.streamingLinks.youtubeMusic)
    ?? safeUrl(release.streamingLinks.youtube)
    ?? safeUrl(release.streamingLinks.amazonMusic)
    ?? safeUrl(release.streamingLinks.tidal)
    ?? safeUrl(release.streamingLinks.bandlab)
    ?? safeUrl(release.streamingLinks.website)
    ?? null
}

export function FeaturedRelease({ release }: FeaturedReleaseProps) {

  if (!release) {
    return (
      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            title="Latest Release"
            subtitle="On Deck"
          />
          <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/50 bg-secondary/20 py-20 text-center">
            <Music className="mb-4 h-12 w-12 text-muted-foreground/30" />
            <p className="text-muted-foreground">The next release appears here the moment it goes live.</p>
          </div>
        </div>
      </section>
    )
  }

  const spotifyUrl = safeUrl(release.streamingLinks.spotify)
  const appleMusicUrl = safeUrl(release.streamingLinks.appleMusic)
  const primaryStreamingUrl = getPrimaryStreamingLink(release)
  const primaryCtaLabel = release.supportsLocalPlayback ? 'Press Play' : 'Choose a Platform'
  const sectionTitle = release.isFeatured ? 'Current Focus' : 'Start Here'
  const sectionSubtitle = release.supportsLocalPlayback ? 'Lead record' : 'Now streaming'
  const summary = release.supportsLocalPlayback
    ? `"${release.title}" is the record pulling everything forward right now. Start here, then move through the rest of the Trey Trizzy catalog.`
    : `"${release.title}" is leading the moment right now. Start here, then follow the rest of the Trey Trizzy catalog outward.`

  return (
    <section className="px-6 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          title={sectionTitle}
          subtitle={sectionSubtitle}
        />

        <div className="mt-10 overflow-hidden rounded-2xl bg-gradient-to-br from-secondary/60 to-secondary/20 md:mt-14 shadow-xl-dark">
          <div className="featured-release-layout flex flex-col md:flex-row md:items-center">
            <div className="featured-release-art relative aspect-square w-full md:w-5/12 lg:w-2/5">
              {release.coverArtUrl ? (
                <Image
                  src={release.coverArtUrl}
                  alt={`${release.title} cover by Trey Trizzy`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 40vw"
                  priority
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-secondary">
                  <Music className="h-24 w-24 text-muted-foreground/10" />
                </div>
              )}

              {release.routeHref ? (
                <Link
                  href={release.routeHref}
                  className="group absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 hover:bg-black/50"
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-foreground/0 shadow-lg-dark transition-all duration-300 group-hover:bg-foreground group-hover:shadow-lg">
                    <Play
                      className="h-8 w-8 translate-x-0.5 text-foreground opacity-0 transition-all duration-300 group-hover:text-background group-hover:opacity-100"
                      fill="currentColor"
                    />
                  </div>
                </Link>
              ) : primaryStreamingUrl ? (
                <a
                  href={primaryStreamingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 hover:bg-black/50"
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-foreground/0 shadow-lg-dark transition-all duration-300 group-hover:bg-foreground group-hover:shadow-lg">
                    <Radio className="h-8 w-8 text-foreground opacity-0 transition-all duration-300 group-hover:text-background group-hover:opacity-100" />
                  </div>
                </a>
              ) : null}
            </div>

            <div className="featured-release-copy flex flex-1 flex-col justify-center p-8 md:p-14 lg:p-16">
              <span className="text-xs font-semibold uppercase tracking-widest text-accent/90 glow-text">
                {release.isFeatured ? 'Current Focus' : 'Trey Trizzy'}
              </span>

              <h3 className="mt-3 font-serif text-4xl font-bold italic leading-tight sm:text-5xl md:text-6xl text-balance">
                {release.title}
              </h3>

              <p className="mt-6 text-lg leading-relaxed text-muted-foreground/90">
                {release.description ?? summary}
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-sm text-muted-foreground">
                <span>{release.releaseLabel}</span>
                {typeof release.trackCount === 'number' && release.trackCount > 0 && (
                  <>
                    <span className="h-1 w-1 self-center rounded-full bg-muted-foreground/40" />
                    <span>{release.trackCount} track{release.trackCount === 1 ? '' : 's'}</span>
                  </>
                )}
                {typeof release.runtimeSeconds === 'number' && release.runtimeSeconds > 0 && (
                  <>
                    <span className="h-1 w-1 self-center rounded-full bg-muted-foreground/40" />
                    <span>{formatRuntimeLabel(release.runtimeSeconds)}</span>
                  </>
                )}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent/80">
                  {release.supportsLocalPlayback ? 'Play on Site' : 'Stream Now'}
                </span>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {release.routeHref ? (
                  <Button
                    asChild
                    className="group rounded-full bg-foreground px-6 py-3 font-semibold text-background transition-all duration-300 hover:shadow-lg-dark hover:scale-105 active:scale-95"
                  >
                    <Link
                      href={release.routeHref}
                      onClick={() => trackPressPlay(release.id, 'home')}
                    >
                      <Play
                        className="mr-2 h-5 w-5 transition-transform group-hover:scale-110"
                        fill="currentColor"
                      />
                      {primaryCtaLabel}
                    </Link>
                  </Button>
                ) : primaryStreamingUrl ? (
                  <Button
                    asChild
                    className="group rounded-full bg-foreground px-6 py-3 font-semibold text-background transition-all duration-300 hover:shadow-lg-dark hover:scale-105 active:scale-95"
                  >
                    <a
                      href={primaryStreamingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackChoosePlatform(release.id, 'home')}
                    >
                      <Radio className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" />
                      {primaryCtaLabel}
                    </a>
                  </Button>
                ) : null}

                {spotifyUrl && (
                  <Button
                    asChild
                    variant="outline"
                    className="group rounded-full border-accent/40 bg-accent/5 px-6 py-3 font-semibold text-foreground transition-all duration-300 hover:bg-accent/15 hover:shadow-md-dark hover:scale-105 active:scale-95"
                  >
                    <a
                      href={spotifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackPlatformPillClick('spotify', release.id, 'home')}
                    >
                      <PlatformLogo
                        platform="spotify"
                        brand
                        className="mr-2 h-5 w-5 transition-transform group-hover:scale-110"
                      />
                      Stream the record
                    </a>
                  </Button>
                )}

                {appleMusicUrl && (
                  <Button
                    asChild
                    variant="ghost"
                    className="rounded-full px-2 text-sm font-semibold text-foreground/75 hover:bg-transparent hover:text-foreground"
                  >
                    <a
                      href={appleMusicUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackPlatformPillClick('appleMusic', release.id, 'home')}
                    >
                      <PlatformLogo
                        platform="appleMusic"
                        brand
                        className="mr-2 h-4 w-4"
                      />
                      Apple Music
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
