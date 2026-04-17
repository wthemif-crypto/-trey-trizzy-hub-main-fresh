import { Metadata } from 'next'
import Link from 'next/link'
import { getReleases } from '@/lib/data-service'
import { ReleaseGrid } from '@/components/listen/release-grid'
import { ReleaseFilters } from '@/components/listen/release-filters'
import { Footer } from '@/components/layout/footer'
import { Music } from 'lucide-react'
import { EmptyState } from '@/components/ui/empty-state'
import { PromoCallout } from '@/components/promo/promo-callout'
import { Button } from '@/components/ui/button'
import {
  formatReleaseDateLabel,
  formatRuntimeLabel,
  formatTrackCount,
} from '@/lib/content-metadata'

export const metadata: Metadata = {
  title: 'Listen',
  description:
    'Stream the latest Trey Trizzy music, start with the current release era, and move deeper into the catalog.',
}

export const dynamic = 'force-dynamic'

export default async function ListenPage() {
  const releases = await getReleases()
  const hasReleases = releases.length > 0
  const featuredRelease = releases.find((release) => release.isFeatured) ?? releases[0]
  const featuredTrackCount = featuredRelease?.tracks.length ?? 0
  const featuredRuntime =
    featuredRelease?.tracks.reduce((sum, track) => {
      const duration = Number(track.duration)
      return sum + (Number.isFinite(duration) ? duration : 0)
    }, 0) ?? 0

  return (
    <>
      {/* Page Header */}
      <div className="pt-28 md:pt-36 pb-4">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-accent/80">
              Music
            </p>
            <h1 className="font-serif text-5xl font-bold italic leading-tight text-balance sm:text-6xl md:text-7xl lg:text-8xl">
              Listen
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-muted-foreground/80">
              All the music in one place. Start with the latest, then explore the full catalog.
            </p>
          </div>
        </div>
      </div>

      {featuredRelease && (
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
                    The newest track. Listen now, then check out the video or join Fan Access for
                    exclusive music.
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
                    <Link href={`/listen/${featuredRelease.id}`}>Play {featuredRelease.title}</Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="rounded-full">
                    <Link href="/watch">Watch the visual</Link>
                  </Button>
                  <Button asChild size="lg" variant="ghost" className="rounded-full">
                    <Link href="/fan-access">Join Fan Access</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Promo Callout - TEMPORARY */}
      <div className="mt-8 md:mt-12">
        <div className="mx-auto max-w-7xl px-6">
          <PromoCallout variant="compact" />
        </div>
      </div>

      {/* Filters */}
      <div className="mt-10 md:mt-14 pb-4">
        <div className="mx-auto max-w-7xl px-6">
          <ReleaseFilters />
        </div>
      </div>

      {/* Content */}
      <div className="mt-10 md:mt-14 py-12">
        <div className="mx-auto max-w-7xl px-6">
          {hasReleases ? (
            <ReleaseGrid releases={releases} />
          ) : (
            <EmptyState
              icon={Music}
              title="Catalog Refresh In Progress"
              description="New music lands here as soon as it is ready for the public catalog."
            />
          )}
        </div>
      </div>

      <Footer />
    </>
  )
}
