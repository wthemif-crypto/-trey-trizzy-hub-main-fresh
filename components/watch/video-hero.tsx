'use client'

import Link from 'next/link'
import Image from 'next/image'
import type { Release, Video } from '@/types'
import { formatRuntimeLabel, formatVideoPublishedLabel } from '@/lib/content-metadata'
import { getVideoThumbnail } from '@/lib/video-utils'
import { Play, Video as VideoIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { trackReleaseInteraction } from '@/lib/analytics'

interface VideoHeroProps {
  video: Video
  heroRelease?: Release | null
  currentRelease?: Release | null
}

export function VideoHero({ video, heroRelease, currentRelease }: VideoHeroProps) {
  const thumbnail = getVideoThumbnail(video)

  return (
    <section className="relative min-h-[70vh] pt-16 md:pt-0">
      <div className="absolute inset-0 bg-secondary">
        {thumbnail ? (
          <Image
            src={thumbnail}
            alt={video.title}
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-secondary to-secondary/80">
            <VideoIcon className="h-24 w-24 text-muted-foreground/10" />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />
      </div>

      <div className="relative flex min-h-[70vh] items-end pb-12 md:pb-20">
        <div className="mx-auto w-full max-w-7xl px-6">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full border border-accent/30 bg-accent/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent glow-text">
              Featured Video
            </span>

            <h1 className="mt-6 font-serif text-5xl font-bold italic leading-tight text-balance sm:text-6xl md:text-7xl lg:text-8xl">
              {video.title}
            </h1>

            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm">
              <span className="rounded-full border border-accent/20 bg-accent/10 px-3.5 py-1.5 font-semibold capitalize text-accent/90">
                {video.type.replace('_', ' ')}
              </span>
              <span className="font-medium text-muted-foreground/80">
                {formatRuntimeLabel(video.duration)}
              </span>
              <span className="h-1 w-1 rounded-full bg-muted-foreground/30" />
              <time
                dateTime={video.releaseDate.toISOString()}
                className="text-muted-foreground/80"
                suppressHydrationWarning
              >
                {formatVideoPublishedLabel(video.releaseDate)}
              </time>
            </div>

            {video.description && (
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground/90">
                {video.description}
              </p>
            )}

            {heroRelease && (
              <div className="mt-8 rounded-3xl border border-accent/20 bg-accent/5 p-5 text-sm text-foreground shadow-sm shadow-black/5">
                <p className="font-semibold">Matching release</p>
                <p className="mt-2 text-muted-foreground/80">
                  {heroRelease.title} is the song behind this video. Stream it or explore the
                  release story now.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Button asChild variant="secondary" size="sm" className="rounded-full px-4 py-2">
                    <Link
                      href={`/listen/${heroRelease.id}`}
                      onClick={() => trackReleaseInteraction(heroRelease.id, 'view', 'watch')}
                    >
                      Stream the song
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="sm" className="rounded-full px-4 py-2">
                    <Link
                      href={`/listen/${heroRelease.id}`}
                      onClick={() => trackReleaseInteraction(heroRelease.id, 'view', 'watch')}
                    >
                      Release details
                    </Link>
                  </Button>
                </div>
              </div>
            )}

            <div className="mt-10">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <Button
                  asChild
                  size="lg"
                  className="group rounded-full bg-foreground px-8 py-3 font-semibold text-background transition-all duration-300 hover:scale-110 hover:shadow-lg-dark active:scale-95"
                >
                  <Link href={`/watch/${video.id}`}>
                    <Play
                      className="mr-2 h-5 w-5 transition-transform group-hover:scale-125"
                      fill="currentColor"
                    />
                    Watch Now
                  </Link>
                </Button>
                {currentRelease && (
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="rounded-full border-accent/40 bg-accent/5 px-8 py-3 font-semibold text-foreground transition-all duration-300 hover:scale-105 hover:bg-accent/15 hover:shadow-md-dark active:scale-95"
                  >
                    <Link
                      href={`/listen/${currentRelease.id}`}
                      onClick={() => trackReleaseInteraction(currentRelease.id, 'view', 'watch')}
                    >
                      Explore the current era
                    </Link>
                  </Button>
                )}
              </div>
              <div className="mt-4 text-sm text-muted-foreground/80">
                {heroRelease ? (
                  <span>Want the full story? Start with the release that inspired this video.</span>
                ) : (
                  <span>Discover more music and the release stories behind Trey&apos;s latest visuals.</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
