'use client'

import { useVideos, type Content } from '@/hooks/use-content'
import Link from 'next/link'
import Image from 'next/image'
import { Play, Lock, Loader2 } from 'lucide-react'

interface DynamicVideoGridProps {
  showLoader?: boolean
}

export function DynamicVideoGrid({ showLoader = true }: DynamicVideoGridProps) {
  const { content: videos, isLoading } = useVideos()

  if (isLoading && showLoader) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (videos.length === 0) {
    return null
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-2xl font-bold italic">Latest Uploads</h2>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((video) => (
          <DynamicVideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  )
}

function DynamicVideoCard({ video }: { video: Content }) {
  const thumbnail = video.thumbnail_url
  
  return (
    <Link href={video.url} target="_blank" rel="noopener noreferrer" className="group">
      <div className="relative aspect-video overflow-hidden rounded-xl bg-secondary transition-all group-hover:ring-2 group-hover:ring-accent/50">
        {/* Video thumbnail */}
        {thumbnail ? (
          <Image
            src={thumbnail}
            alt={video.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-secondary">
            <Play className="h-10 w-10 text-muted-foreground" />
          </div>
        )}
        
        {/* Play overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all group-hover:bg-black/40">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10 opacity-0 backdrop-blur-sm transition-all group-hover:opacity-100 group-hover:scale-100 scale-90">
            <Play className="h-6 w-6 translate-x-0.5 text-white" fill="currentColor" />
          </div>
        </div>

        {/* Premium badge */}
        {video.is_premium && (
          <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
            <Lock className="h-3 w-3" />
            Premium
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
          {new Date(video.created_at).toLocaleDateString('en-US', { 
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
