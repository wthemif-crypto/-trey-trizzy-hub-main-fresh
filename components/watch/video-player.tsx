'use client'

import Link from 'next/link'
import Image from 'next/image'
import type { Video } from '@/types'
import { formatDuration } from '@/lib/data'
import { 
  ArrowLeft, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX,
  Maximize,
  Settings,
  Video as VideoIcon,
  Share2,
  Heart,
  Download
} from 'lucide-react'
import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { cn } from '@/lib/utils'

// Map video IDs to thumbnail images
const videoThumbnails: Record<string, string> = {
  '1': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Facetune_19-02-2026-01-38-34-uMslUibsgbVR8BbwBOgA4Hfr7kYGJm.jpeg',
  '2': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Facetune_19-02-2026-01-44-16-DsDLqDT7oC9UfFm4pwTmyvdvo2Z1cB.jpeg',
  '3': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Facetune_19-02-2026-01-40-26-2uWMji0wfPFaZIYSMkPhts8Q1ov6Wa.jpeg',
}

interface VideoPlayerProps {
  video: Video
}

export function VideoPlayer({ video }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolume] = useState(0.8)
  const [currentTime, setCurrentTime] = useState(0)
  const [showControls, setShowControls] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)

  const progress = video.duration > 0 ? (currentTime / video.duration) * 100 : 0

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
    // TODO: Connect to Mux player
  }

  const toggleMute = () => {
    setIsMuted(!isMuted)
  }

  const handleVolumeChange = (value: number[]) => {
    setVolume(value[0] / 100)
    setIsMuted(value[0] === 0)
  }

  const handleProgressChange = (value: number[]) => {
    const newTime = (value[0] / 100) * video.duration
    setCurrentTime(newTime)
  }

  const handleFullscreen = () => {
    if (containerRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen()
      } else {
        containerRef.current.requestFullscreen()
      }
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

      {/* Video Container */}
      <div 
        ref={containerRef}
        className="relative aspect-video w-full bg-black md:aspect-cinema"
        onMouseEnter={() => setShowControls(true)}
        onMouseLeave={() => setShowControls(isPlaying ? false : true)}
      >
        {/* Video thumbnail / player - connect to Mux */}
        <div className="absolute inset-0">
          {videoThumbnails[video.id] ? (
            <Image
              src={videoThumbnails[video.id]}
              alt={video.title}
              fill
              className="object-cover"
              sizes="100vw"
              priority
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <VideoIcon className="h-24 w-24 text-white/10" />
            </div>
          )}
          {/* 
            TODO: Connect to Mux Player
            <MuxPlayer
              playbackId={video.muxPlaybackId}
              metadata={{
                video_id: video.id,
                video_title: video.title,
              }}
            />
          */}
        </div>

        {/* Click to play overlay */}
        {!isPlaying && (
          <button
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors hover:bg-black/40"
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-white/30 bg-white/10 backdrop-blur-sm transition-all hover:scale-110 hover:border-white/50 hover:bg-white/20">
              <Play className="h-8 w-8 translate-x-1 text-white" fill="currentColor" />
            </div>
          </button>
        )}

        {/* Controls */}
        <div className={cn(
          'absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 transition-opacity md:p-6',
          showControls ? 'opacity-100' : 'opacity-0'
        )}>
          {/* Progress bar */}
          <div className="mb-4">
            <Slider
              value={[progress]}
              onValueChange={handleProgressChange}
              max={100}
              step={0.1}
              className="w-full"
              aria-label="Video progress"
            />
            <div className="mt-1 flex justify-between text-xs text-white/70">
              <span>{formatDuration(Math.floor(currentTime))}</span>
              <span>{formatDuration(video.duration)}</span>
            </div>
          </div>

          {/* Control buttons */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={togglePlay}
                className="flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/20"
              >
                {isPlaying ? (
                  <Pause className="h-5 w-5" fill="currentColor" />
                ) : (
                  <Play className="h-5 w-5 translate-x-0.5" fill="currentColor" />
                )}
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={toggleMute}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/20"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="h-5 w-5" />
                  ) : (
                    <Volume2 className="h-5 w-5" />
                  )}
                </button>
                <Slider
                  value={[isMuted ? 0 : volume * 100]}
                  onValueChange={handleVolumeChange}
                  max={100}
                  step={1}
                  className="hidden w-20 md:block"
                  aria-label="Volume"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                className="hidden h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/20 md:flex"
              >
                <Settings className="h-5 w-5" />
              </button>
              <button
                onClick={handleFullscreen}
                className="flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/20"
              >
                <Maximize className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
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
            {/* Type badge */}
            <span className="inline-block rounded-full bg-secondary px-3 py-1 text-xs font-medium capitalize">
              {video.type.replace('_', ' ')}
            </span>

            {/* Title */}
            <h1 className="mt-3 font-serif text-3xl font-bold italic sm:text-4xl">
              {video.title}
            </h1>

            {/* Meta */}
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span>{new Date(video.releaseDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}</span>
              <span className="h-1 w-1 rounded-full bg-muted-foreground/50" />
              <span>{formatDuration(video.duration)}</span>
            </div>

            {/* Description */}
            {video.description && (
              <p className="mt-4 max-w-2xl text-muted-foreground leading-relaxed">
                {video.description}
              </p>
            )}

            {/* Tags */}
            {video.tags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {video.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-secondary/50 px-3 py-1 text-xs text-muted-foreground"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-2 lg:flex-col">
            <Button variant="outline" size="sm" className="rounded-full">
              <Heart className="mr-2 h-4 w-4" />
              Save
            </Button>
            <Button variant="outline" size="sm" className="rounded-full">
              <Share2 className="mr-2 h-4 w-4" />
              Share
            </Button>
            <Button variant="outline" size="sm" className="rounded-full">
              <Download className="mr-2 h-4 w-4" />
              Download
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
