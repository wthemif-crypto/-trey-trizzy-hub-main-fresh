'use client'

import Link from 'next/link'
import Image from 'next/image'
import type { Video } from '@/types'
import { formatDuration } from '@/lib/data'
import { Play } from 'lucide-react'

// Map video IDs to thumbnail images
const videoThumbnails: Record<string, string> = {
  '1': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Facetune_19-02-2026-01-38-34-uMslUibsgbVR8BbwBOgA4Hfr7kYGJm.jpeg', // Live performance
  '2': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Facetune_19-02-2026-01-44-16-DsDLqDT7oC9UfFm4pwTmyvdvo2Z1cB.jpeg', // Studio session
  '3': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Facetune_19-02-2026-01-40-26-2uWMji0wfPFaZIYSMkPhts8Q1ov6Wa.jpeg', // Visualizer
}

interface VideoGridProps {
  videos: Video[]
}

export function VideoGrid({ videos }: VideoGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {videos.map((video) => (
        <VideoCard key={video.id} video={video} />
      ))}
    </div>
  )
}

function VideoCard({ video }: { video: Video }) {
  const thumbnail = videoThumbnails[video.id]
  
  return (
    <Link href={`/watch/${video.id}`} className="group">
      <div className="relative aspect-video overflow-hidden rounded-xl bg-secondary transition-all group-hover:ring-2 group-hover:ring-accent/50">
        {/* Video thumbnail */}
        {thumbnail && (
          <Image
            src={thumbnail}
            alt={video.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        )}
        
        {/* Play overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all group-hover:bg-black/40">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10 opacity-0 backdrop-blur-sm transition-all group-hover:opacity-100 group-hover:scale-100 scale-90">
            <Play className="h-6 w-6 translate-x-0.5 text-white" fill="currentColor" />
          </div>
        </div>

        {/* Duration badge */}
        <div className="absolute right-3 bottom-3 rounded-full bg-black/70 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
          {formatDuration(video.duration)}
        </div>

        {/* Type badge */}
        <div className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium capitalize text-white backdrop-blur-sm">
          {video.type.replace('_', ' ')}
        </div>

        {/* Members only badge */}
        {video.isMembersOnly && (
          <div className="absolute right-3 top-3 rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
            Members
          </div>
        )}
      </div>
      
      <div className="mt-4">
        <h3 className="font-semibold transition-colors group-hover:text-accent line-clamp-2">
          {video.title}
        </h3>
        {video.description && (
          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
            {video.description}
          </p>
        )}
        <p className="mt-2 text-xs text-muted-foreground" suppressHydrationWarning>
          {new Date(video.releaseDate).toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short',
            day: 'numeric',
            timeZone: 'UTC'
          })}
        </p>
      </div>
    </Link>
  )
}
