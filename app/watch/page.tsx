import { Metadata } from 'next'
import Link from 'next/link'
import { getReleaseById, getVideoById, siteSettings } from '@/lib/data'
import { normalizeOhMyVideo } from '@/lib/oh-my'
import {
  getFeaturedOfficialTreyTrizzyVideo,
  getOfficialTreyTrizzyChannelVideos,
} from '@/lib/official-youtube-channel'
import { VideoHero } from '@/components/watch/video-hero'
import { VideoGrid } from '@/components/watch/video-grid'
import { VideoFilters } from '@/components/watch/video-filters'
import { DynamicVideoGrid } from '@/components/watch/dynamic-video-grid'
import { Footer } from '@/components/layout/footer'
import { Video as VideoIcon } from 'lucide-react'
import { EmptyState } from '@/components/ui/empty-state'
import { PromoCallout } from '@/components/promo/promo-callout'

export const metadata: Metadata = {
  title: 'Watch',
  description: 'Watch music videos, behind the scenes content, visualizers, and more from Trey Trizzy.',
}

export const dynamic = 'force-dynamic'

const fallbackFeaturedVideo = getVideoById('1')
const defaultFeaturedVideo = fallbackFeaturedVideo
  ? normalizeOhMyVideo(fallbackFeaturedVideo)
  : null

if (!defaultFeaturedVideo) {
  throw new Error('Missing canonical Oh My video metadata in lib/data.ts')
}

export default async function WatchPage() {
  const [videos, featuredVideo] = await Promise.all([
    getOfficialTreyTrizzyChannelVideos(),
    getFeaturedOfficialTreyTrizzyVideo(),
  ])

  const heroVideo = featuredVideo ?? defaultFeaturedVideo
  const currentRelease = getReleaseById(siteSettings.featuredReleaseId)
  const heroRelease =
    heroVideo.relatedReleaseId
      ? getReleaseById(heroVideo.relatedReleaseId) ?? currentRelease
      : currentRelease
  const otherVideos = videos.filter((v) => v.id !== heroVideo.id)
  const hasVideos = videos.length > 0

  return (
    <>
      {/* Featured Video Hero */}
      {heroVideo && (
        <VideoHero
          video={heroVideo}
          heroRelease={heroRelease}
          currentRelease={currentRelease}
        />
      )}

      {/* Discover the release journey */}
      <section className="mx-auto max-w-7xl px-6 pt-10 md:pt-14">
        <div className="rounded-[2rem] border border-border/30 bg-background/90 p-8 shadow-2xl shadow-black/5">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.9fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-accent/80">
                Official videos
              </p>
              <h2 className="mt-4 font-serif text-3xl font-bold italic tracking-tight text-foreground sm:text-4xl">
                Watch the video, then stream the song.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-muted-foreground/80">
                All the official music videos in one place. Watch first, then listen to the 
                full tracks.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <Link
                href={heroRelease ? `/listen/${heroRelease.id}` : '/listen'}
                className="rounded-3xl border border-border/30 bg-accent/10 px-5 py-4 text-left text-sm font-semibold text-foreground transition hover:border-accent/40 hover:bg-accent/15"
              >
                <span className="block text-xs uppercase tracking-[0.24em] text-muted-foreground">Listen</span>
                <span className="mt-2 block text-base text-foreground">
                  {heroRelease ? `Stream ${heroRelease.title}` : 'Stream the latest'}
                </span>
              </Link>
              <Link
                href={currentRelease ? `/listen/${currentRelease.id}` : '/latest'}
                className="rounded-3xl border border-border/30 bg-background/95 px-5 py-4 text-left text-sm font-semibold text-foreground transition hover:border-accent/40 hover:bg-accent/5"
              >
                <span className="block text-xs uppercase tracking-[0.24em] text-muted-foreground">Latest release</span>
                <span className="mt-2 block text-base text-foreground">
                  {currentRelease ? currentRelease.title : 'See the latest'}
                </span>
              </Link>
              <Link
                href="/fan-access"
                className="rounded-3xl border border-border/30 bg-background/95 px-5 py-4 text-left text-sm font-semibold text-foreground transition hover:border-accent/40 hover:bg-accent/5"
              >
                <span className="block text-xs uppercase tracking-[0.24em] text-muted-foreground">Fan Access</span>
                <span className="mt-2 block text-base text-foreground">Join free for exclusive content</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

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

      {/* Official Channel Videos */}
      <div className="mt-10 py-12">
        <div className="mx-auto max-w-7xl px-6">
          {hasVideos ? (
            <div className="space-y-8">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent/80">
                    All Videos
                  </p>
                  <h2 className="mt-3 font-serif text-3xl font-bold italic">
                    Official music videos and more.
                  </h2>
                </div>
                <p className="hidden text-sm text-muted-foreground md:block">
                  {videos.length} videos
                </p>
              </div>
              <VideoGrid videos={otherVideos} />
            </div>
          ) : (
            <EmptyState
              icon={VideoIcon}
              title="Visual Archive Refresh In Progress"
              description="New visuals appear here as soon as they are cleared for the public site."
            />
          )}
        </div>
      </div>

      {/* Site Uploads */}
      <div className="py-12">
        <div className="mx-auto max-w-7xl px-6">
          <DynamicVideoGrid showLoader={false} />
        </div>
      </div>

      <Footer />
    </>
  )
}
