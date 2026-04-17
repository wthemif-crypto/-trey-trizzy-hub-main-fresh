'use client'

import Image from 'next/image'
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
  Repeat,
  Repeat1,
  Shuffle,
  ChevronDown,
  ListMusic,
  Music,
  Lock,
  Loader2
} from 'lucide-react'
import Link from 'next/link'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { Slider } from '@/components/ui/slider'
import { VisuallyHidden } from '@radix-ui/react-visually-hidden'

interface FullscreenPlayerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  localTime: number
  setLocalTime: (time: number) => void
}

export function FullscreenPlayer({ 
  open, 
  onOpenChange,
  localTime,
  setLocalTime 
}: FullscreenPlayerProps) {
  const {
    currentTrack,
    currentRelease,
    queue,
    isPlaying,
    volume,
    isMuted,
    isShuffled,
    repeatMode,
    duration,
    pause,
    resume,
    next,
    previous,
    setVolume,
    toggleMute,
    toggleShuffle,
    cycleRepeatMode,
    seek,
    audioState,
    isAuthenticated,
  } = usePlayer()

  if (!currentTrack) return null

  const progress = duration > 0 ? (localTime / duration) * 100 : 0
  const resolvedRelease = currentRelease ?? getReleaseById(currentTrack.releaseId) ?? null
  const coverArt =
    resolvedRelease?.coverArtUrl ??
    (resolvedRelease?.id ? RELEASE_COVER_ART[resolvedRelease.id] : undefined) ??
    RELEASE_COVER_ART[currentTrack.releaseId]

  const handleProgressChange = (value: number[]) => {
    const newTime = Math.floor((value[0] / 100) * duration)
    seek(newTime)
    setLocalTime(newTime)
  }

  const getRepeatIcon = () => {
    if (repeatMode === 'one') return <Repeat1 className="h-5 w-5" />
    return <Repeat className="h-5 w-5" />
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex h-[100dvh] max-h-none w-screen max-w-none flex-col border-0 bg-background p-0 sm:rounded-none">
        <VisuallyHidden>
          <DialogTitle>Now Playing</DialogTitle>
        </VisuallyHidden>
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4">
          <button
            onClick={() => onOpenChange(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-secondary"
            aria-label="Close"
          >
            <ChevronDown className="h-6 w-6" />
          </button>
          <div className="text-center">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Now Playing
            </p>
            <p className="text-sm font-medium">{resolvedRelease?.title || 'Unknown'}</p>
          </div>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-secondary"
            aria-label="Queue"
          >
            <ListMusic className="h-5 w-5" />
          </button>
        </div>

        {/* Album Art */}
        <div className="flex flex-1 items-center justify-center px-8 py-4">
          <div className="relative aspect-square w-full max-w-sm overflow-hidden rounded-2xl bg-secondary shadow-2xl">
            {coverArt ? (
              <Image
                src={coverArt}
                alt={resolvedRelease?.title || 'Album art'}
                fill
                className="object-cover"
                sizes="384px"
                priority
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <Music className="h-24 w-24 text-muted-foreground/30" />
              </div>
            )}
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-2xl ring-1 ring-white/10" />
          </div>
        </div>

        {/* Track Info */}
        <div className="px-8 text-center">
          <h2 className="text-balance text-2xl font-bold">{currentTrack.title}</h2>
          <p className="mt-1 text-muted-foreground">
            {resolvedRelease?.title || 'Unknown Release'}
          </p>
          {currentTrack.isExplicit && (
            <span className="mt-2 inline-block rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium uppercase">
              Explicit
            </span>
          )}
        </div>

        {/* Progress */}
        <div className="px-8 py-6">
          <Slider
            value={[progress]}
            onValueChange={handleProgressChange}
            max={100}
            step={0.1}
            className="w-full"
            aria-label="Track progress"
          />
          <div className="mt-2 flex justify-between text-xs text-muted-foreground">
            <span>{formatDuration(localTime)}</span>
            <span>{formatDuration(duration)}</span>
          </div>
        </div>

        {/* Main Controls */}
        <div className="flex items-center justify-center gap-6 px-8">
          <button
            onClick={toggleShuffle}
            className={cn(
              'flex h-12 w-12 items-center justify-center rounded-full transition-all',
              isShuffled ? 'text-accent' : 'text-muted-foreground hover:text-foreground'
            )}
            aria-label="Shuffle"
          >
            <Shuffle className="h-5 w-5" />
          </button>
          
          <button
            onClick={previous}
            className="flex h-14 w-14 items-center justify-center rounded-full transition-colors hover:bg-secondary"
            aria-label="Previous"
          >
            <SkipBack className="h-7 w-7" fill="currentColor" />
          </button>
          
          {audioState === 'requires-auth' ? (
            <Link
              href="/auth/login"
              onClick={() => onOpenChange(false)}
              className="flex items-center justify-center rounded-full bg-accent/20 text-accent transition-transform hover:scale-105 active:scale-95"
              style={{ width: '72px', height: '72px' }}
              title="Sign in to listen"
            >
              <Lock className="h-8 w-8" />
            </Link>
          ) : audioState === 'loading' ? (
            <button
              disabled
              className="flex items-center justify-center rounded-full bg-foreground/70 text-background"
              style={{ width: '72px', height: '72px' }}
            >
              <Loader2 className="h-8 w-8 animate-spin" />
            </button>
          ) : (
            <button
              onClick={isPlaying ? pause : resume}
              className="flex items-center justify-center rounded-full bg-foreground text-background transition-transform hover:scale-105 active:scale-95"
              style={{ width: '72px', height: '72px' }}
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? (
                <Pause className="h-8 w-8" fill="currentColor" />
              ) : (
                <Play className="h-8 w-8 translate-x-1" fill="currentColor" />
              )}
            </button>
          )}
          
          <button
            onClick={next}
            className="flex h-14 w-14 items-center justify-center rounded-full transition-colors hover:bg-secondary"
            aria-label="Next"
          >
            <SkipForward className="h-7 w-7" fill="currentColor" />
          </button>
          
          <button
            onClick={cycleRepeatMode}
            className={cn(
              'flex h-12 w-12 items-center justify-center rounded-full transition-all',
              repeatMode !== 'off' ? 'text-accent' : 'text-muted-foreground hover:text-foreground'
            )}
            aria-label="Repeat"
          >
            {getRepeatIcon()}
          </button>
        </div>

        {/* Volume */}
        <div className="flex items-center justify-center gap-3 px-8 py-6 pb-[calc(1.5rem+env(safe-area-inset-bottom,0))]">
          <button
            onClick={toggleMute}
            className="flex h-10 w-10 items-center justify-center text-muted-foreground"
            aria-label={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="h-5 w-5" />
            ) : (
              <Volume2 className="h-5 w-5" />
            )}
          </button>
          <Slider
            value={[isMuted ? 0 : volume * 100]}
            onValueChange={([val]) => setVolume(val / 100)}
            max={100}
            step={1}
            className="w-32"
            aria-label="Volume"
          />
        </div>

        {/* Queue Preview */}
        {queue.length > 1 && (
          <div className="border-t border-border/50 px-8 py-4">
            <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Up Next
            </p>
            <div className="space-y-2">
              {queue.slice(
                queue.findIndex(t => t.id === currentTrack.id) + 1,
                queue.findIndex(t => t.id === currentTrack.id) + 3
              ).map((track) => (
                <div key={track.id} className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded bg-secondary">
                    <Music className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{track.title}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {formatDuration(track.duration)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </DialogContent>
    </Dialog>
  )
}
