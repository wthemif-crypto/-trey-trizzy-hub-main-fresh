'use client'

import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { usePlayer } from '@/contexts/player-context'
import { formatDuration, getReleaseById, RELEASE_COVER_ART } from '@/lib/data'
import { cn } from '@/lib/utils'
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX,
  Maximize2,
  Music,
  Lock,
  Loader2
} from 'lucide-react'
import Link from 'next/link'
import { useState, useRef, useEffect } from 'react'
import { FullscreenPlayer } from './fullscreen-player'
import { Slider } from '@/components/ui/slider'
import { shouldHideAppShell } from '@/lib/shell-visibility'

export function StickyPlayer() {
  const pathname = usePathname()
  const {
    currentTrack,
    currentRelease,
    isPlaying,
    volume,
    isMuted,
    currentTime,
    duration,
    pause,
    resume,
    next,
    previous,
    setVolume,
    toggleMute,
    seek,
    audioState,
    isAuthenticated,
  } = usePlayer()

  const [fullscreenOpen, setFullscreenOpen] = useState(false)
  const [localTime, setLocalTime] = useState(0)
  const progressRef = useRef<HTMLDivElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null)

  // Simulate playback progress
  useEffect(() => {
    if (!isPlaying || !currentTrack) return
    
    const interval = setInterval(() => {
      setLocalTime(prev => {
        const newTime = prev + 1
        if (newTime >= duration) {
          next()
          return 0
        }
        return newTime
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isPlaying, currentTrack, duration, next])

  // Reset local time when track changes
  useEffect(() => {
    setLocalTime(currentTime)
  }, [currentTrack, currentTime])

  if (!currentTrack || shouldHideAppShell(pathname)) return null

  const progress = duration > 0 ? (localTime / duration) * 100 : 0
  const resolvedRelease = currentRelease ?? getReleaseById(currentTrack.releaseId) ?? null
  const coverArt =
    resolvedRelease?.coverArtUrl ??
    (resolvedRelease?.id ? RELEASE_COVER_ART[resolvedRelease.id] : undefined) ??
    RELEASE_COVER_ART[currentTrack.releaseId]

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressRef.current) return
    const rect = progressRef.current.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const percentage = clickX / rect.width
    const newTime = Math.floor(percentage * duration)
    seek(newTime)
    setLocalTime(newTime)
  }

  return (
    <>
      {/* Desktop/Tablet Player */}
      <div className="fixed bottom-0 left-0 right-0 z-40 hidden md:block border-t border-border/30">
        <div className="glass-strong">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex h-20 items-center gap-6">
              {/* Track Info */}
              <div className="flex min-w-0 flex-1 items-center gap-4">
                <button
                  onClick={() => setFullscreenOpen(true)}
                  className="group relative flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-lg bg-secondary/60 overflow-hidden transition-all duration-300 hover:scale-110 hover:bg-secondary hover:shadow-md-dark"
                >
                  {coverArt ? (
                    <Image
                      src={coverArt}
                      alt={resolvedRelease?.title || 'Album art'}
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  ) : (
                    <Music className="h-6 w-6 text-muted-foreground/70 transition-all group-hover:text-foreground" />
                  )}
                  <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/0 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:bg-black/40">
                    <Maximize2 className="h-5 w-5 text-accent" />
                  </div>
                </button>
                <div className="min-w-0">
                  <p className="truncate font-medium text-sm">{currentTrack.title}</p>
                  <p className="truncate text-xs text-muted-foreground/70">
                    {resolvedRelease?.title || 'Unknown Release'}
                  </p>
                </div>
              </div>

              {/* Controls */}
              <div className="flex flex-col items-center gap-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={previous}
                    className="flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 hover:bg-secondary/60 active:scale-95"
                    aria-label="Previous track"
                  >
                    <SkipBack className="h-5 w-5 transition-transform hover:scale-110" />
                  </button>
                  {audioState === 'requires-auth' ? (
                    <Link
                      href="/auth/login"
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 text-accent transition-all duration-200 hover:scale-110 active:scale-95 shadow-md-dark"
                      title="Sign in to listen"
                    >
                      <Lock className="h-5 w-5" />
                    </Link>
                  ) : audioState === 'loading' ? (
                    <button
                      disabled
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-foreground/70 text-background transition-all duration-200 shadow-md-dark"
                    >
                      <Loader2 className="h-5 w-5 animate-spin" />
                    </button>
                  ) : (
                    <button
                      onClick={isPlaying ? pause : resume}
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-foreground text-background transition-all duration-200 hover:scale-110 active:scale-95 shadow-md-dark"
                      aria-label={isPlaying ? 'Pause' : 'Play'}
                    >
                      {isPlaying ? (
                        <Pause className="h-5 w-5" fill="currentColor" />
                      ) : (
                        <Play className="h-5 w-5 translate-x-0.5" fill="currentColor" />
                      )}
                    </button>
                  )}
                  <button
                    onClick={next}
                    className="flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 hover:bg-secondary/60 active:scale-95"
                    aria-label="Next track"
                  >
                    <SkipForward className="h-5 w-5 transition-transform hover:scale-110" />
                  </button>
                </div>

                {/* Progress Bar */}
                <div className="flex w-80 items-center gap-2">
                  <span className="w-10 text-right text-xs text-muted-foreground/60 font-medium">
                    {formatDuration(localTime)}
                  </span>
                  <div
                    ref={progressRef}
                    onClick={handleProgressClick}
                    className="relative h-1.5 flex-1 cursor-pointer rounded-full bg-secondary/70 hover:h-2 transition-all duration-200"
                  >
                    <div
                      className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-accent to-accent/80 transition-all duration-100"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <span className="w-10 text-xs text-muted-foreground/60 font-medium">
                    {formatDuration(duration)}
                  </span>
                </div>
              </div>

              {/* Volume & Actions */}
              <div className="flex flex-1 items-center justify-end gap-2">
                <button
                  onClick={toggleMute}
                  className="flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 hover:bg-secondary/60 active:scale-95"
                  aria-label={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="h-5 w-5 transition-transform hover:scale-110" />
                  ) : (
                    <Volume2 className="h-5 w-5 transition-transform hover:scale-110" />
                  )}
                </button>
                <Slider
                  value={[isMuted ? 0 : volume * 100]}
                  onValueChange={([val]) => setVolume(val / 100)}
                  max={100}
                  step={1}
                  className="w-24"
                  aria-label="Volume"
                />
                <button
                  onClick={() => setFullscreenOpen(true)}
                  className="flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 hover:bg-secondary/60 active:scale-95"
                  aria-label="Fullscreen player"
                >
                  <Maximize2 className="h-5 w-5 transition-transform hover:scale-110" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Mini Player */}
      <div className="fixed bottom-16 left-0 right-0 z-40 px-4 pb-2 md:hidden">
        <button
          onClick={() => setFullscreenOpen(true)}
          className="glass flex w-full items-center gap-3 rounded-2xl p-4 transition-all duration-200 active:scale-[0.98] hover:shadow-md-dark"
        >
          <div className="relative flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-secondary/60 overflow-hidden">
            {coverArt ? (
              <Image
                src={coverArt}
                alt={resolvedRelease?.title || 'Album art'}
                fill
                className="object-cover"
                sizes="48px"
              />
            ) : (
              <Music className="h-5 w-5 text-muted-foreground/70" />
            )}
          </div>
          <div className="min-w-0 flex-1 text-left">
            <p className="truncate text-sm font-medium">{currentTrack.title}</p>
            <p className="truncate text-xs text-muted-foreground/70">
              {resolvedRelease?.title || 'Unknown Release'}
            </p>
          </div>
          {audioState === 'requires-auth' ? (
            <Link
              href="/auth/login"
              onClick={(e) => e.stopPropagation()}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 text-accent transition-all duration-200 hover:scale-110 active:scale-95"
              title="Sign in to listen"
            >
              <Lock className="h-4 w-4" />
            </Link>
          ) : audioState === 'loading' ? (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground/70 text-background">
              <Loader2 className="h-4 w-4 animate-spin" />
            </div>
          ) : (
            <div
              onClick={(e) => {
                e.stopPropagation()
                isPlaying ? pause() : resume()
              }}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground text-background transition-all duration-200 hover:scale-110 active:scale-95"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" fill="currentColor" />
              ) : (
                <Play className="h-4 w-4 translate-x-0.5" fill="currentColor" />
              )}
            </div>
          )}
        </button>
        
        {/* Progress indicator */}
        <div className="absolute bottom-2 left-7 right-7 h-1 overflow-hidden rounded-full bg-secondary/40">
          <div
            className="h-full bg-gradient-to-r from-accent to-accent/80 transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Fullscreen Player Modal */}
      <FullscreenPlayer 
        open={fullscreenOpen} 
        onOpenChange={setFullscreenOpen}
        localTime={localTime}
        setLocalTime={setLocalTime}
      />
    </>
  )
}
