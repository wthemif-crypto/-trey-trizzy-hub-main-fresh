import { Metadata } from 'next'
import Link from 'next/link'
import { getReleaseById, getVideoById } from '@/lib/data'
import { getReleases } from '@/lib/data-service'
import { getListenCatalog } from '@/lib/listen-catalog'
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
import { InternalLinkCluster } from '@/components/site/internal-link-cluster'
import { Video as VideoIcon } from 'lucide-react'
import { EmptyState } from '@/components/ui/empty-state'
import { PromoCallout } from '@/components/promo/promo-callout'
import { BreadcrumbJsonLd } from '@/components/seo/breadcrumb-json-ld'

export const metadata: Metadata = {
  title: 'Watch',
  description: 'Watch Trey Trizzy visuals, from Oh My to the records shaping The Consultation era and everything around it.',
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
  const [videos, featuredVideo, releases] = await Promise.all([
    getOfficialTreyTrizzyChannelVideos(),
    getFeaturedOfficialTreyTrizzyVideo(),
    getReleases(),
  ])

  const catalog = await getListenCatalog(releases)
  const topCatalogRelease = catalog[0]
  const currentRelease = topCatalogRelease?.localReleaseId ? getReleaseById(topCatalogRelease.localReleaseId) : null
  const heroVideo = featuredVideo ?? defaultFeaturedVideo
  const heroRelease =
    heroVideo.relatedReleaseId
      ? getReleaseById(heroVideo.relatedReleaseId) ?? currentRelease
      : currentRelease
  const otherVideos = videos.filter((video) => video.id !== heroVideo.id)
  const hasVideos = videos.length > 0

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Watch', path: '/watch' }]} />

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
                The visuals speak first.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-muted-foreground/80">
                Every visual in one place. No filler.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <Link
                href={heroRelease ? `/listen/${heroRelease.id}` : '/listen'}
                className="rounded-3xl border border-border/30 bg-accent/10 px-5 py-4 text-left text-sm font-semibold text-foreground transition hover:border-accent/40 hover:bg-accent/15"
              >
                <span className="block text-xs uppercase tracking-[0.24em] text-muted-foreground">Record</span>
                <span className="mt-2 block text-base text-foreground">
                  {heroRelease ? `Stream ${heroRelease.title}` : 'Stream the record'}
                </span>
              </Link>
              <Link
                href={currentRelease ? `/listen/${currentRelease.id}` : '/latest'}
                className="rounded-3xl border border-border/30 bg-background/95 px-5 py-4 text-left text-sm font-semibold text-foreground transition hover:border-accent/40 hover:bg-accent/5"
              >
                <span className="block text-xs uppercase tracking-[0.24em] text-muted-foreground">Current era</span>
                <span className="mt-2 block text-base text-foreground">
                  {currentRelease ? currentRelease.title : 'Step into the world'}
                </span>
              </Link>
              <Link
                href="/fan-access"
                className="rounded-3xl border border-border/30 bg-background/95 px-5 py-4 text-left text-sm font-semibold text-foreground transition hover:border-accent/40 hover:bg-accent/5"
              >
                <span className="block text-xs uppercase tracking-[0.24em] text-muted-foreground">Fan Access</span>
                <span className="mt-2 block text-base text-foreground">Enter for exclusive access</span>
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
                    Trey Trizzy on screen.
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

      <InternalLinkCluster
        eyebrow="Keep Exploring"
        title="Let the visuals lead you back to the records."
        description="Watch first if you want to, but the strongest next move is still the same: stream the song, read the story, or step into Fan Access."
        items={[
          {
            eyebrow: 'Listen now',
            title: currentRelease ? `Stream ${currentRelease.title}` : 'Stream the current record',
            description: 'Move from the featured visual back into the official music shaping the current era.',
            href: currentRelease ? `/listen/${currentRelease.id}` : '/listen',
          },
          {
            eyebrow: 'Read the story',
            title: 'See the rollout context',
            description: 'Follow the release stories, editorials, and deeper perspective behind the visuals.',
            href: '/read',
          },
          {
            eyebrow: 'Join Fan Access',
            title: 'Get closer to the next drop',
            description: 'Enter for exclusive tracks, direct updates, and early access before the public gets there.',
            href: '/fan-access',
          },
        ]}
      />

      <Footer />
    </>
  )
}
