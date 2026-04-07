'use client'

import Link from 'next/link'
import Image from 'next/image'
import { getFeaturedVideo, formatDuration } from '@/lib/data'
import { Video, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SectionHeader } from '@/components/ui/section-header'

// Map video IDs to thumbnail images
const videoThumbnails: Record<string, string> = {
  '1': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Facetune_19-02-2026-01-38-34-uMslUibsgbVR8BbwBOgA4Hfr7kYGJm.jpeg',
  '2': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Facetune_19-02-2026-01-44-16-DsDLqDT7oC9UfFm4pwTmyvdvo2Z1cB.jpeg',
  '3': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Facetune_19-02-2026-01-40-26-2uWMji0wfPFaZIYSMkPhts8Q1ov6Wa.jpeg',
}

export function FeaturedVideo() {
  const video = getFeaturedVideo()

  if (!video) {
    return (
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            title="Featured Video"
            subtitle="Watch"
          />
          <div className="mt-10 flex aspect-video flex-col items-center justify-center rounded-2xl border border-dashed border-border/30 bg-secondary/20 text-center ring-1 ring-border/10">
            <Video className="mb-4 h-12 w-12 text-muted-foreground/15" />
            <p className="text-sm font-medium text-muted-foreground/60">New visuals coming soon</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          title="Featured Video"
          subtitle="Watch"
          action={{ label: 'View All', href: '/watch' }}
        />
        
        <Link 
          href={`/watch/${video.id}`}
          className="group mt-10 block md:mt-14"
        >
          <div className="relative aspect-video overflow-hidden rounded-2xl bg-secondary shadow-xl-dark ring-1 ring-border/20 transition-all duration-300 hover:ring-accent/30">
            {/* Video thumbnail */}
            {videoThumbnails[video.id] ? (
              <Image
                src={videoThumbnails[video.id]}
                alt={video.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="100vw"
                priority
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-secondary to-secondary/80">
                <Video className="h-20 w-20 text-muted-foreground/10" />
              </div>
            )}
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-all duration-300 group-hover:from-black/95 group-hover:via-black/40" />
            
            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-white/30 bg-white/10 backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-white/60 group-hover:bg-white/20 group-hover:shadow-lg">
                <Play className="h-8 w-8 translate-x-0.5 text-white transition-transform group-hover:scale-110" fill="currentColor" />
              </div>
            </div>

            {/* Duration badge */}
            <div className="absolute right-4 top-4 rounded-full bg-black/70 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
              {formatDuration(video.duration)}
            </div>

            {/* Info */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8 md:p-10 transition-all duration-300 group-hover:from-black/90">
              <span className="inline-block rounded-full bg-accent/20 border border-accent/30 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent/90">
                {video.type.replace('_', ' ')}
              </span>
              <h3 className="mt-4 font-serif text-3xl font-bold italic leading-tight text-white sm:text-4xl md:text-5xl text-balance">
                {video.title}
              </h3>
              {video.description && (
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 line-clamp-2">
                  {video.description}
                </p>
              )}
            </div>
          </div>
        </Link>
      </div>
    </section>
  )
}
