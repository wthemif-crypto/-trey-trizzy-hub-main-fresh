'use client'

import Link from 'next/link'
import type { Video } from '@/types'
import { formatDuration } from '@/lib/data'
import { Play, Video as VideoIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface VideoHeroProps {
  video: Video
}

export function VideoHero({ video }: VideoHeroProps) {
  return (
    <section className="relative min-h-[70vh] pt-16 md:pt-0">
      {/* Background */}
      <div className="absolute inset-0 bg-secondary">
        {/* Video thumbnail placeholder - connect to Vercel Blob or Mux */}
        <div className="absolute inset-0 flex items-center justify-center">
          <VideoIcon className="h-32 w-32 text-muted-foreground/10" />
        </div>
        
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative flex min-h-[70vh] items-end pb-12 md:pb-16">
        <div className="mx-auto w-full max-w-7xl px-6">
          <div className="max-w-2xl">
            {/* Badge */}
            <span className="inline-block rounded-full bg-accent/20 px-3 py-1 text-xs font-medium uppercase tracking-wider text-accent">
              Featured Video
            </span>

            {/* Title */}
            <h1 className="mt-4 font-serif text-4xl font-bold italic sm:text-5xl md:text-6xl">
              {video.title}
            </h1>

            {/* Meta */}
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span className="rounded-full bg-secondary/80 px-3 py-1 capitalize backdrop-blur-sm">
                {video.type.replace('_', ' ')}
              </span>
              <span>{formatDuration(video.duration)}</span>
              <span>{new Date(video.releaseDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}</span>
            </div>

            {/* Description */}
            {video.description && (
              <p className="mt-4 max-w-xl text-muted-foreground leading-relaxed">
                {video.description}
              </p>
            )}

            {/* CTA */}
            <div className="mt-8">
              <Button 
                asChild
                size="lg"
                className="group rounded-full bg-foreground px-8 text-background hover:bg-foreground/90"
              >
                <Link href={`/watch/${video.id}`}>
                  <Play className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" fill="currentColor" />
                  Watch Now
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
