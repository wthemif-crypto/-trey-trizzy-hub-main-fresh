'use client'

import Link from 'next/link'
import { ArrowLeft, Share2, ExternalLink, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { LikeButton } from '@/components/social/like-button'
import { CommentSection } from '@/components/social/comment-section'

interface Content {
  id: string
  title: string
  description: string | null
  type: string
  url: string
  file_url: string | null
  thumbnail_url: string | null
  media_source_type: string | null
  media_url: string | null
  access_level: string | null
  is_premium: boolean
  is_published: boolean
  metadata: Record<string, unknown>
  created_at: string
  updated_at: string
}

interface DynamicVideoPlayerProps {
  content: Content
}

export function DynamicVideoPlayer({ content }: DynamicVideoPlayerProps) {
  const mediaSource = content.media_source_type || 'upload'
  const mediaUrl = content.media_url || content.url

  // Extract YouTube video ID
  const getYouTubeId = (url: string) => {
    const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/)
    return match ? match[1] : null
  }

  // Render the appropriate player based on source type
  const renderPlayer = () => {
    if (mediaSource === 'youtube' || (mediaUrl && getYouTubeId(mediaUrl))) {
      const youtubeId = getYouTubeId(mediaUrl)
      if (youtubeId) {
        return (
          <iframe
            src={`https://www.youtube.com/embed/${youtubeId}?rel=0&modestbranding=1`}
            title={content.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        )
      }
    }

    if (mediaSource === 'upload' && content.file_url) {
      return (
        <video
          src={content.file_url}
          controls
          className="absolute inset-0 h-full w-full"
          poster={content.thumbnail_url || undefined}
        >
          Your browser does not support the video tag.
        </video>
      )
    }

    // Fallback for direct video URLs
    if (mediaUrl && (mediaUrl.endsWith('.mp4') || mediaUrl.endsWith('.webm') || mediaUrl.endsWith('.mov'))) {
      return (
        <video
          src={mediaUrl}
          controls
          className="absolute inset-0 h-full w-full"
          poster={content.thumbnail_url || undefined}
        >
          Your browser does not support the video tag.
        </video>
      )
    }

    // External link fallback
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-white/70">
        <p>This video is hosted externally</p>
        <Button asChild variant="outline" className="text-white border-white/30 hover:bg-white/10">
          <a href={mediaUrl} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="mr-2 h-4 w-4" />
            Watch on External Site
          </a>
        </Button>
      </div>
    )
  }

  const handleShare = async () => {
    const url = window.location.href
    if (navigator.share) {
      try {
        await navigator.share({
          title: content.title,
          text: content.description || `Check out ${content.title}`,
          url,
        })
      } catch (err) {
        // User cancelled or error
      }
    } else {
      await navigator.clipboard.writeText(url)
      alert('Link copied to clipboard!')
    }
  }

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

      {/* Video Player */}
      <div className="relative aspect-video w-full bg-black md:aspect-cinema">
        {renderPlayer()}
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
            {/* Badges */}
            <div className="flex flex-wrap gap-2">
              {content.access_level && content.access_level !== 'public' && (
                <span className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
                  <Lock className="h-3 w-3" />
                  {content.access_level === 'premium' ? 'Premium' : 'Members Only'}
                </span>
              )}
              {content.is_premium && content.access_level === 'public' && (
                <span className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
                  <Lock className="h-3 w-3" />
                  Premium
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className="mt-3 font-serif text-3xl font-bold italic sm:text-4xl">
              {content.title}
            </h1>

            {/* Meta */}
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span suppressHydrationWarning>
                {new Date(content.created_at).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  timeZone: 'UTC'
                })}
              </span>
            </div>

            {/* Description */}
            {content.description && (
              <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                {content.description}
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-2 lg:flex-col">
            <LikeButton contentId={content.id} />
            <Button variant="outline" size="sm" className="rounded-full" onClick={handleShare}>
              <Share2 className="mr-2 h-4 w-4" />
              Share
            </Button>
            {mediaUrl && mediaSource !== 'upload' && (
              <Button asChild variant="outline" size="sm" className="rounded-full">
                <a href={mediaUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Source
                </a>
              </Button>
            )}
          </div>
        </div>

        {/* Comments Section */}
        <div className="mt-12 max-w-2xl border-t border-border pt-8">
          <CommentSection contentId={content.id} />
        </div>
      </div>
    </div>
  )
}
