'use client'

import Link from 'next/link'
import { Release, Video } from '@/types'
import { Music, Play, Video as VideoIcon } from 'lucide-react'
import { formatDuration } from '@/lib/data'
import { SectionHeader } from '@/components/ui/section-header'

interface ContentShelfProps {
  title: string
  subtitle?: string
  items: (Release | Video)[]
  type: 'releases' | 'videos'
  mood?: string
}

export function ContentShelf({ title, subtitle, items, type, mood }: ContentShelfProps) {
  if (items.length === 0) return null

  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          title={title}
          subtitle={subtitle || mood}
          action={{ 
            label: 'See All', 
            href: type === 'releases' ? '/listen' : '/watch' 
          }}
        />
        
        <div className="mt-6 md:mt-8">
          {/* Horizontal scroll container */}
          <div className="scrollbar-hide -mx-6 flex gap-4 overflow-x-auto px-6 pb-4">
            {items.map((item) => (
              <Link
                key={item.id}
                href={type === 'releases' ? `/listen/${item.id}` : `/watch/${item.id}`}
                className="group flex-shrink-0"
              >
                {'type' in item && item.type !== 'single' && item.type !== 'ep' && item.type !== 'album' && item.type !== 'mixtape' ? (
                  // Video card
                  <VideoCard video={item as Video} />
                ) : (
                  // Release card
                  <ReleaseCard release={item as Release} />
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ReleaseCard({ release }: { release: Release }) {
  return (
    <div className="w-40 sm:w-48">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-secondary transition-all group-hover:ring-2 group-hover:ring-accent/50">
        {/* Cover art placeholder */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Music className="h-12 w-12 text-muted-foreground/20" />
        </div>
        
        {/* Play overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all group-hover:bg-black/40">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-foreground opacity-0 shadow-lg transition-all group-hover:opacity-100">
            <Play className="h-5 w-5 translate-x-0.5 text-background" fill="currentColor" />
          </div>
        </div>
      </div>
      
      <div className="mt-3">
        <h4 className="truncate font-medium transition-colors group-hover:text-accent">
          {release.title}
        </h4>
        <p className="mt-1 truncate text-sm capitalize text-muted-foreground">
          {release.type}
        </p>
      </div>
    </div>
  )
}

function VideoCard({ video }: { video: Video }) {
  return (
    <div className="w-64 sm:w-72">
      <div className="relative aspect-video overflow-hidden rounded-xl bg-secondary transition-all group-hover:ring-2 group-hover:ring-accent/50">
        {/* Thumbnail placeholder */}
        <div className="absolute inset-0 flex items-center justify-center">
          <VideoIcon className="h-10 w-10 text-muted-foreground/20" />
        </div>
        
        {/* Duration */}
        <div className="absolute right-2 bottom-2 rounded bg-black/70 px-2 py-0.5 text-xs font-medium text-white">
          {formatDuration(video.duration)}
        </div>
        
        {/* Play overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all group-hover:bg-black/40">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 opacity-0 backdrop-blur-sm transition-all group-hover:opacity-100">
            <Play className="h-5 w-5 translate-x-0.5 text-white" fill="currentColor" />
          </div>
        </div>
      </div>
      
      <div className="mt-3">
        <h4 className="truncate font-medium transition-colors group-hover:text-accent">
          {video.title}
        </h4>
        <p className="mt-1 truncate text-sm capitalize text-muted-foreground">
          {video.type.replace('_', ' ')}
        </p>
      </div>
    </div>
  )
}
