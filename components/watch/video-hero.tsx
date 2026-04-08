'use client'

import Link from 'next/link'
import Image from 'next/image'
import type { Video } from '@/types'
import { formatDuration } from '@/lib/data'
import { Play } from 'lucide-react'
import { Button } from '@/components/ui/button'

// Map video IDs to thumbnail images
const videoThumbnails: Record<string, string> = {
  '1': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Facetune_19-02-2026-01-38-34-uMslUibsgbVR8BbwBOgA4Hfr7kYGJm.jpeg', // Live performance
  '2': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Facetune_19-02-2026-01-44-16-DsDLqDT7oC9UfFm4pwTmyvdvo2Z1cB.jpeg', // Studio session
  '3': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Facetune_19-02-2026-01-40-26-2uWMji0wfPFaZIYSMkPhts8Q1ov6Wa.jpeg', // Visualizer
}

interface VideoHeroProps {
  video: Video
}

export function VideoHero({ video }: VideoHeroProps) {
  const thumbnail = videoThumbnails[video.id]
  
  return (
    <section className="relative min-h-[70vh] pt-16 md:pt-0">
      {/* Background */}
      <div className="absolute inset-0 bg-secondary">
        {/* Video thumbnail */}
        {thumbnail && (
          <Image
            src={thumbnail}
            alt={video.title}
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
        )}
        
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative flex min-h-[70vh] items-end pb-12 md:pb-20">
        <div className="mx-auto w-full max-w-7xl px-6">
          <div className="max-w-3xl">
            {/* Badge */}
            <span className="inline-block rounded-full bg-accent/15 border border-accent/30 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent glow-text">
              ✦ Featured Video
            </span>

            {/* Title */}
            <h1 className="mt-6 font-serif text-5xl font-bold italic leading-tight text-balance sm:text-6xl md:text-7xl lg:text-8xl">
              {video.title}
            </h1>

            {/* Meta */}
            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm">
              <span className="rounded-full bg-accent/10 border border-accent/20 px-3.5 py-1.5 font-semibold text-accent/90 capitalize">
                {video.type.replace('_', ' ')}
              </span>
              <span className="text-muted-foreground/80 font-medium">{formatDuration(video.duration)}</span>
              <span className="h-1 w-1 rounded-full bg-muted-foreground/30" />
              <time dateTime={video.releaseDate} className="text-muted-foreground/80" suppressHydrationWarning>{new Date(video.releaseDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' })}</time>
            </div>

            {/* Description */}
            {video.description && (
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground/90">
                {video.description}
              </p>
            )}

            {/* CTA */}
            <div className="mt-10">
              <Button 
                asChild
                size="lg"
                className="group rounded-full bg-foreground px-8 py-3 text-background font-semibold transition-all duration-300 hover:shadow-lg-dark hover:scale-110 active:scale-95"
              >
                <Link href={`/watch/${video.id}`}>
                  <Play className="mr-2 h-5 w-5 transition-transform group-hover:scale-125" fill="currentColor" />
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
