'use client'

import Link from 'next/link'
import { getFeaturedVideo, formatDuration } from '@/lib/data'
import { Video, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SectionHeader } from '@/components/ui/section-header'

export function FeaturedVideo() {
  const video = getFeaturedVideo()

  if (!video) {
    return (
      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            title="Featured Video"
            subtitle="Watch"
          />
          <div className="mt-8 flex aspect-video flex-col items-center justify-center rounded-2xl border border-dashed border-border/50 bg-secondary/20 text-center">
            <Video className="mb-4 h-12 w-12 text-muted-foreground/30" />
            <p className="text-muted-foreground">New visuals coming soon</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          title="Featured Video"
          subtitle="Watch"
          action={{ label: 'View All', href: '/watch' }}
        />
        
        <Link 
          href={`/watch/${video.id}`}
          className="group mt-8 block md:mt-12"
        >
          <div className="relative aspect-video overflow-hidden rounded-2xl bg-secondary">
            {/* Video thumbnail placeholder - connect to Vercel Blob or Mux */}
            <div className="absolute inset-0 flex items-center justify-center">
              <Video className="h-20 w-20 text-muted-foreground/20" />
            </div>
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            
            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-white/30 bg-white/10 backdrop-blur-sm transition-all group-hover:scale-110 group-hover:border-white/50 group-hover:bg-white/20">
                <Play className="h-8 w-8 translate-x-0.5 text-white" fill="currentColor" />
              </div>
            </div>

            {/* Duration badge */}
            <div className="absolute right-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
              {formatDuration(video.duration)}
            </div>

            {/* Info */}
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <span className="inline-block rounded-full bg-accent/20 px-3 py-1 text-xs font-medium uppercase tracking-wider text-accent">
                {video.type.replace('_', ' ')}
              </span>
              <h3 className="mt-3 font-serif text-2xl font-bold italic text-white sm:text-3xl md:text-4xl">
                {video.title}
              </h3>
              {video.description && (
                <p className="mt-2 max-w-2xl text-sm text-white/70 line-clamp-2">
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
