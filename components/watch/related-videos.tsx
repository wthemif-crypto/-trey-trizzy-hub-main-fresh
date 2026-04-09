'use client'

import Link from 'next/link'
import Image from 'next/image'
import type { Video } from '@/types'
import { formatDuration, VIDEO_DATA } from '@/lib/data'
import { Play, Video as VideoIcon } from 'lucide-react'
import { SectionHeader } from '@/components/ui/section-header'

interface RelatedVideosProps {
  videos: Video[]
}

export function RelatedVideos({ videos }: RelatedVideosProps) {
  if (videos.length === 0) return null

  return (
    <section className="mx-auto max-w-7xl px-6 pb-12">
      <SectionHeader
        title="More Videos"
        subtitle="Related"
        action={{ label: 'View All', href: '/watch' }}
      />
      
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {videos.map((video) => {
          const videoData = VIDEO_DATA[video.id]
          const thumbnail = videoData?.thumbnail
          
          return (
          <Link key={video.id} href={`/watch/${video.id}`} className="group">
            <div className="relative aspect-video overflow-hidden rounded-lg bg-secondary transition-all group-hover:ring-2 group-hover:ring-accent/50">
              {thumbnail ? (
                <Image
                  src={thumbnail}
                  alt={video.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <VideoIcon className="h-8 w-8 text-muted-foreground/20" />
                </div>
              )}
              
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all group-hover:bg-black/40">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 opacity-0 backdrop-blur-sm transition-all group-hover:opacity-100">
                  <Play className="h-4 w-4 translate-x-0.5 text-white" fill="currentColor" />
                </div>
              </div>

              <div className="absolute right-2 bottom-2 rounded bg-black/70 px-2 py-0.5 text-xs font-medium text-white">
                {formatDuration(video.duration)}
              </div>
            </div>
            
            <div className="mt-2">
              <h3 className="text-sm font-medium transition-colors group-hover:text-accent line-clamp-2">
                {video.title}
              </h3>
              <p className="mt-1 text-xs capitalize text-muted-foreground">
                {video.type.replace('_', ' ')}
              </p>
            </div>
          </Link>
        )})}
      </div>
    </section>
  )
}
