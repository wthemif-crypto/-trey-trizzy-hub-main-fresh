import { Metadata } from 'next'
import { releases, tracks as allTracks } from '@/lib/data'
import { ReleaseGrid } from '@/components/listen/release-grid'
import { ReleaseFilters } from '@/components/listen/release-filters'
import { Footer } from '@/components/layout/footer'
import { Music } from 'lucide-react'
import { EmptyState } from '@/components/ui/empty-state'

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
      <div className="pt-24 md:pt-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <h1 className="font-serif text-4xl font-bold italic sm:text-5xl md:text-6xl">
              Listen
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Stream the latest releases and discover the full catalog.
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-8 md:mt-12">
        <div className="mx-auto max-w-7xl px-6">
          <ReleaseFilters />
        </div>
      </div>

      {/* Content */}
      <div className="mt-8 md:mt-12 pb-8">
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
