import { Metadata } from 'next'
import { releases, tracks as allTracks } from '@/lib/data'
import { ReleaseGrid } from '@/components/listen/release-grid'
import { ReleaseFilters } from '@/components/listen/release-filters'
import { Footer } from '@/components/layout/footer'
import { Music } from 'lucide-react'
import { EmptyState } from '@/components/ui/empty-state'
import { PromoCallout } from '@/components/promo/promo-callout'

export const metadata: Metadata = {
  title: 'Listen',
  description: 'Stream the latest music from Trey Trizzy. Singles, EPs, albums, and exclusive releases.',
}

export default function ListenPage() {
  // Get all releases with their tracks
  const releasesWithTracks = releases.map(release => ({
    ...release,
    tracks: allTracks.filter(t => t.releaseId === release.id)
  }))

  const hasReleases = releases.length > 0

  return (
    <>
      {/* Page Header */}
      <div className="pt-28 md:pt-36 pb-4">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <h1 className="font-serif text-5xl font-bold italic leading-tight text-balance sm:text-6xl md:text-7xl lg:text-8xl">
              Listen
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-muted-foreground/80">
              Stream the latest releases and discover the full catalog of premium music.
            </p>
          </div>
        </div>
      </div>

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
            <ReleaseGrid releases={releasesWithTracks} />
          ) : (
            <EmptyState
              icon={Music}
              title="New Music Coming Soon"
              description="The catalog is being prepared. Check back soon for new releases."
            />
          )}
        </div>
      </div>

      <Footer />
    </>
  )
}
