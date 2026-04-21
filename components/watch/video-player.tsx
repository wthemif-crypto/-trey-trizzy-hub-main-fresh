'use client'

import Link from 'next/link'
import type { Release, Video } from '@/types'
import { formatRuntimeLabel, formatVideoPublishedLabel } from '@/lib/content-metadata'
import { getVideoYouTubeId } from '@/lib/video-utils'
import { 
  ArrowLeft, 
  Share2,
  Heart,
  ExternalLink
} from 'lucide-react'
import { Button } from '@/components/ui/button'

interface VideoPlayerProps {
  video: Video
  relatedRelease?: Release | null
}

export function VideoPlayer({ video, relatedRelease }: VideoPlayerProps) {
  const youtubeId = getVideoYouTubeId(video)

  return (
    <div className="pt-16 md:pt-0">
      {/* Back button (mobile) */}
      <div className="absolute left-4 top-20 z-20 md:hidden">
        <Link
          href="/watch"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
      </div>

      {/* Embedded YouTube Player */}
      <div className="relative aspect-video w-full bg-black md:aspect-cinema">
        {youtubeId ? (
          <iframe
            src={`https://www.youtube.com/embed/${youtubeId}?rel=0&modestbranding=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-white/50">
            Video not available
          </div>
        )}
      </div>

      {/* Video Info */}
      <div className="mx-auto max-w-7xl px-6 py-8">
        {/* Back link (desktop) */}
        <Link
          href="/watch"
          className="mb-6 hidden items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground md:inline-flex"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Videos
        </Link>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex-1">
            {/* Type badge */}
            <span className="inline-block rounded-full bg-secondary px-3 py-1 text-xs font-medium capitalize">
              {video.type.replace('_', ' ')}
            </span>

            {/* Title */}
            <h1 className="mt-3 font-serif text-3xl font-bold italic sm:text-4xl">
              {video.title}
            </h1>

            {/* Meta */}
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span suppressHydrationWarning>{formatVideoPublishedLabel(video.releaseDate, 'long')}</span>
              <span className="h-1 w-1 rounded-full bg-muted-foreground/50" />
              <span>{formatRuntimeLabel(video.duration)}</span>
            </div>

            {/* Description */}
            {video.description && (
              <p className="mt-4 max-w-2xl text-muted-foreground leading-relaxed">
                {video.description}
              </p>
            )}

            {/* Tags */}
            {video.tags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {video.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-secondary/50 px-3 py-1 text-xs text-muted-foreground"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {relatedRelease && (
              <div className="mt-6 rounded-3xl border border-accent/20 bg-accent/5 p-5 text-sm text-foreground shadow-sm shadow-black/5">
                <p className="font-semibold">Stream the matching song</p>
                <p className="mt-2 text-muted-foreground/80">
                  {relatedRelease.title} is the release this video was built for. Listen now or explore the full release page.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Button asChild size="sm" className="rounded-full px-4 py-2">
                    <Link href={`/listen/${relatedRelease.id}`}>Listen now</Link>
                  </Button>
                  <Button asChild variant="outline" size="sm" className="rounded-full px-4 py-2">
                    <Link href={`/listen/${relatedRelease.id}`}>Release details</Link>
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-2 lg:flex-col">
            <Button variant="outline" size="sm" className="rounded-full">
              <Heart className="mr-2 h-4 w-4" />
              Save
            </Button>
            <Button variant="outline" size="sm" className="rounded-full">
              <Share2 className="mr-2 h-4 w-4" />
              Share
            </Button>
            {youtubeId && (
              <Button asChild variant="outline" size="sm" className="rounded-full">
                <a 
                  href={`https://www.youtube.com/watch?v=${youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  YouTube
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
