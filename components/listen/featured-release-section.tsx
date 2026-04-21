'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  formatReleaseDateLabel,
  formatRuntimeLabel,
  formatTrackCount,
} from '@/lib/content-metadata'
import type { ListenCatalogEntry } from '@/lib/listen-catalog'
import { trackPressPlay, trackChoosePlatform } from '@/lib/analytics'
import type { Release } from '@/types'

interface FeaturedReleaseSectionProps {
  featuredRelease: Release | null
  topCatalogRelease?: ListenCatalogEntry
}

export function FeaturedReleaseSection({
  featuredRelease,
  topCatalogRelease,
}: FeaturedReleaseSectionProps) {
  const featuredTrackCount = featuredRelease?.tracks.length ?? 0
  const featuredRuntime =
    featuredRelease?.tracks.reduce((sum, track) => {
      const duration = Number(track.duration)
      return sum + (Number.isFinite(duration) ? duration : 0)
    }, 0) ?? 0

  if (!featuredRelease) return null

  return (
    <section className="mt-8 md:mt-10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-[2rem] border border-border/30 bg-secondary/30 p-8 shadow-xl shadow-black/10">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent/85">
                Latest release
              </p>
              <h2 className="mt-4 font-serif text-3xl font-bold italic text-balance sm:text-4xl">
                {featuredRelease.title}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground/80">
                Start here. Explore the full catalog, watch the visual, or go deeper with Fan Access.
              </p>
              <div className="mt-5 flex flex-wrap gap-3 text-sm text-muted-foreground/80">
                <span>{formatReleaseDateLabel(featuredRelease.releaseDate, 'long')}</span>
                {featuredTrackCount > 0 && (
                  <>
                    <span className="h-1 w-1 self-center rounded-full bg-muted-foreground/40" />
                    <span>{formatTrackCount(featuredTrackCount)}</span>
                  </>
                )}
                {featuredRuntime > 0 && (
                  <>
                    <span className="h-1 w-1 self-center rounded-full bg-muted-foreground/40" />
                    <span>{formatRuntimeLabel(featuredRuntime)}</span>
                  </>
                )}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              <Button asChild size="lg" className="rounded-full bg-foreground text-background">
                <Link
                  href={`/listen/${featuredRelease.id}`}
                  onClick={() => {
                    if (topCatalogRelease?.supportsLocalPlayback) {
                      trackPressPlay(featuredRelease.id, 'listen')
                    } else {
                      trackChoosePlatform(featuredRelease.id, 'listen')
                    }
                  }}
                >
                  {topCatalogRelease?.supportsLocalPlayback ? 'Press Play' : 'Choose a Platform'}
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full">
                <Link href="/watch">Watch the visual</Link>
              </Button>
              <Button asChild size="lg" variant="ghost" className="rounded-full">
                <Link href="/fan-access">Enter Fan Access</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
