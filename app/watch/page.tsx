import { Metadata } from 'next'
import { videos, getFeaturedVideo } from '@/lib/data'
import { VideoHero } from '@/components/watch/video-hero'
import { VideoGrid } from '@/components/watch/video-grid'
import { VideoFilters } from '@/components/watch/video-filters'
import { Footer } from '@/components/layout/footer'
import { Video } from 'lucide-react'
import { EmptyState } from '@/components/ui/empty-state'

export const metadata: Metadata = {
  title: 'Watch',
  description: 'Watch music videos, behind the scenes content, visualizers, and more from Trey Trizzy.',
}

export default function WatchPage() {
  const featuredVideo = getFeaturedVideo()
  const otherVideos = videos.filter(v => v.id !== featuredVideo?.id)
  const hasVideos = videos.length > 0

  return (
    <>
      {/* Featured Video Hero */}
      {featuredVideo && <VideoHero video={featuredVideo} />}

      {/* Page Header */}
      {!featuredVideo && (
        <div className="pt-24 md:pt-32">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-2xl">
              <h1 className="font-serif text-4xl font-bold italic sm:text-5xl md:text-6xl">
                Watch
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Music videos, visualizers, behind the scenes, and more.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="mt-8 md:mt-12">
        <div className="mx-auto max-w-7xl px-6">
          <VideoFilters />
        </div>
      </div>

      {/* Content */}
      <div className="mt-8 md:mt-12 pb-8">
        <div className="mx-auto max-w-7xl px-6">
          {hasVideos ? (
            <VideoGrid videos={featuredVideo ? otherVideos : videos} />
          ) : (
            <EmptyState
              icon={Video}
              title="New Visuals Coming Soon"
              description="The video vault is being prepared. Check back soon for new content."
            />
          )}
        </div>
      </div>

      <Footer />
    </>
  )
}
