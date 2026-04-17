import { getVideoById, VIDEO_DATA } from '@/lib/data'
import { formatRuntimeLabel, formatVideoPublishedLabel } from '@/lib/content-metadata'
import { normalizeOhMyVideo } from '@/lib/oh-my'
import { SectionHeader } from '@/components/ui/section-header'

const featuredVideoRecord = getVideoById('1')
const featuredVideo = featuredVideoRecord ? normalizeOhMyVideo(featuredVideoRecord) : undefined
const featuredVideoYoutubeId = VIDEO_DATA['1']?.youtubeId ?? 'L9HkoO1aGLs'
const FEATURED_VIDEO = {
  youtubeId: featuredVideoYoutubeId,
  title: featuredVideo?.title ?? 'Trey Trizzy - Oh My (Official Music Video)',
  runtime: featuredVideo?.duration ?? 191,
  publishedAt: featuredVideo?.releaseDate ?? new Date('2026-04-10T00:00:00.000Z'),
}

export function FeaturedVideo() {
  return (
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          title="Watch the visual next"
          subtitle="Official Video"
          action={{ label: 'View All', href: '/watch' }}
        />

        <div className="mt-10 md:mt-14">
          {/* Embedded YouTube Player */}
          <div className="relative aspect-video overflow-hidden rounded-2xl bg-secondary shadow-xl-dark ring-1 ring-border/20">
            <iframe
              src={`https://www.youtube.com/embed/${FEATURED_VIDEO.youtubeId}?rel=0`}
              title={FEATURED_VIDEO.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          </div>
          
          {/* Video Title */}
          <div className="mt-6">
            <span className="inline-block rounded-full bg-accent/20 border border-accent/30 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent/90">
              Featured Video
            </span>
            <h3 className="mt-3 font-serif text-2xl font-bold italic leading-tight sm:text-3xl md:text-4xl text-balance">
              {FEATURED_VIDEO.title}
            </h3>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-muted-foreground/80">
              <span>{formatRuntimeLabel(FEATURED_VIDEO.runtime)}</span>
              <span className="h-1 w-1 rounded-full bg-muted-foreground/30" />
              <span suppressHydrationWarning>
                {formatVideoPublishedLabel(FEATURED_VIDEO.publishedAt)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
