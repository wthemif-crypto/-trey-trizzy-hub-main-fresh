import { Metadata } from 'next'
import { getVideos, getFeaturedVideo } from '@/lib/data-service'
import { VideoHero } from '@/components/watch/video-hero'
import { VideoGrid } from '@/components/watch/video-grid'
import { VideoFilters } from '@/components/watch/video-filters'
import { DynamicVideoGrid } from '@/components/watch/dynamic-video-grid'
import { Footer } from '@/components/layout/footer'
import { Video } from 'lucide-react'
import { EmptyState } from '@/components/ui/empty-state'
import { PromoCallout } from '@/components/promo/promo-callout'

export const metadata: Metadata = {
  title: 'Watch',
  description: 'Watch music videos, behind the scenes content, visualizers, and more from Trey Trizzy.',
}

export default async function WatchPage() {
  const [videos, featuredVideo] = await Promise.all([
    getVideos(),
    getFeaturedVideo()
  ])
  
  const otherVideos = videos.filter(v => v.id !== featuredVideo?.id)
  const hasVideos = videos.length > 0

  return (
    <>
      {/* Featured Video Hero */}
      {featuredVideo && <VideoHero video={featuredVideo} />}

      {/* Page Header */}
      {!featuredVideo && (
        <div className="pt-28 md:pt-36 pb-4">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-3xl">
              <h1 className="font-serif text-5xl font-bold italic leading-tight text-balance sm:text-6xl md:text-7xl lg:text-8xl">
                Watch
              </h1>
              <p className="mt-6 text-xl leading-relaxed text-muted-foreground/80">
                Music videos, visualizers, behind the scenes, and more premium visual content.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Promo Callout - TEMPORARY */}
      <div className="mt-8 md:mt-10">
        <div className="mx-auto max-w-7xl px-6">
          <PromoCallout variant="compact" />
        </div>
      </div>

      {/* Filters */}
      <div className="mt-10 md:mt-14 pb-4">
        <div className="mx-auto max-w-7xl px-6">
          <VideoFilters />
        </div>
      </div>

      {/* Dynamic Content from Admin Uploads */}
      <div className="mt-10 py-12">
        <div className="mx-auto max-w-7xl px-6">
          <DynamicVideoGrid />
        </div>
      </div>

      {/* Static Content */}
      <div className="py-12">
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
