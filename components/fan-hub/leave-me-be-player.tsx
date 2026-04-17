'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Clock, Loader2, Lock, Pause, Play, Share2, Volume2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { usePlayer } from '@/contexts/player-context'
import {
  leaveMeBeExclusiveRelease,
  leaveMeBeExclusiveTrack,
} from '@/lib/fan-exclusives'
import { formatDuration } from '@/lib/data'

export function LeaveMeBePlayer() {
  const {
    currentTrack,
    isPlaying,
    pause,
    resume,
    setQueue,
    audioState,
    isAuthenticated,
  } = usePlayer()

  const [downloadClaimed, setDownloadClaimed] = useState(false)
  const [downloadStatusLoading, setDownloadStatusLoading] = useState(true)

  useEffect(() => {
    let isActive = true

    const fetchDownloadStatus = async () => {
      try {
        const response = await fetch(
          '/api/fan-hub/vault/leave-me-be/download/status',
          { cache: 'no-store' },
        )

        if (!isActive) {
          return
        }

        if (response.ok) {
          const data = await response.json()
          setDownloadClaimed(Boolean(data.claimed))
        } else {
          setDownloadClaimed(false)
        }
      } catch {
        setDownloadClaimed(false)
      } finally {
        if (isActive) {
          setDownloadStatusLoading(false)
        }
      }
    }

    fetchDownloadStatus()

    return () => {
      isActive = false
    }
  }, [])

  const isCurrentTrack = currentTrack?.id === leaveMeBeExclusiveTrack.id

  const handlePlay = () => {
    if (isCurrentTrack) {
      if (isPlaying) {
        pause()
        return
      }

      void resume()
      return
    }

    setQueue([leaveMeBeExclusiveTrack], 0, leaveMeBeExclusiveRelease)
  }

  const handleShare = async () => {
    const url = window.location.href

    if (navigator.share) {
      await navigator.share({
        title: leaveMeBeExclusiveTrack.title,
        text: `Listen to ${leaveMeBeExclusiveTrack.title} by Trey Trizzy`,
        url,
      })
      return
    }

    await navigator.clipboard.writeText(url)
    window.alert('Exclusive track link copied to clipboard!')
  }

  return (
    <div className="rounded-[2rem] border border-white/10 bg-background/70 p-6 shadow-xl-dark backdrop-blur-sm md:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent/80">
        Members-only playback
      </p>
      <h2 className="mt-4 font-serif text-3xl font-bold italic leading-tight text-balance sm:text-4xl">
        Press play while the room is still small.
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground/80">
        This track is sitting in the vault ahead of the album release, so the first listen stays close to Fan Hub
        before it becomes part of a bigger conversation.
      </p>

      <div className="mt-8 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground/70">
        <span className="rounded-full border border-white/10 bg-background/55 px-4 py-2">
          Fan Hub Vault
        </span>
        <span className="rounded-full border border-white/10 bg-background/55 px-4 py-2">
          {formatDuration(leaveMeBeExclusiveTrack.duration)}
        </span>
        <span className="rounded-full border border-white/10 bg-background/55 px-4 py-2">
          Unreleased album cut
        </span>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        {audioState === 'requires-auth' || !isAuthenticated ? (
          <Button
            asChild
            size="lg"
            className="h-14 rounded-full bg-foreground px-8 text-base font-semibold text-background transition-all duration-300 hover:scale-[1.02] hover:shadow-lg-dark active:scale-[0.98]"
          >
            <Link href="/auth/login">
              <Lock className="mr-2 h-5 w-5" />
              Sign in to unlock
            </Link>
          </Button>
        ) : (
          <Button
            onClick={handlePlay}
            size="lg"
            className="h-14 rounded-full bg-foreground px-8 text-base font-semibold text-background transition-all duration-300 hover:scale-[1.02] hover:shadow-lg-dark active:scale-[0.98]"
          >
            {audioState === 'loading' ? (
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            ) : isCurrentTrack && isPlaying ? (
              <Pause className="mr-2 h-5 w-5" fill="currentColor" />
            ) : (
              <Play className="mr-2 h-5 w-5" fill="currentColor" />
            )}
            {audioState === 'loading'
              ? 'Loading the vault'
              : isCurrentTrack && isPlaying
                ? 'Pause exclusive'
                : 'Play exclusive'}
          </Button>
        )}

        <Button
          asChild
          variant="outline"
          size="lg"
          className="h-14 rounded-full border-accent/35 bg-accent/5 px-8 text-base font-semibold transition-all duration-300 hover:bg-accent/10 hover:shadow-md-dark"
        >
          <Link href="/fan-hub/vault">Back to the vault</Link>
        </Button>

        {isAuthenticated ? (
          downloadStatusLoading ? (
            <div className="flex h-14 items-center justify-center rounded-full border border-white/10 bg-background/55 px-8 text-base font-semibold text-muted-foreground">
              Checking download status...
            </div>
          ) : downloadClaimed ? (
            <div className="flex h-14 items-center justify-center rounded-full border border-accent/35 bg-accent/10 px-8 text-base font-semibold text-muted-foreground">
              Download already claimed
            </div>
          ) : (
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-14 rounded-full border-accent/35 bg-accent/5 px-8 text-base font-semibold transition-all duration-300 hover:bg-accent/10 hover:shadow-md-dark"
            >
              <a href="/api/fan-hub/vault/leave-me-be/download">
                Download once for free
              </a>
            </Button>
          )
        ) : null}

        <Button
          onClick={handleShare}
          variant="outline"
          size="lg"
          className="h-14 rounded-full border-accent/35 bg-accent/5 px-8 text-base font-semibold transition-all duration-300 hover:bg-accent/10 hover:shadow-md-dark"
        >
          <Share2 className="mr-2 h-5 w-5" />
          Share track
        </Button>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-[1.5rem] border border-white/10 bg-background/55 p-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
            <Volume2 className="h-5 w-5 text-accent" />
          </div>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-accent/80">
            Private first listen
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground/80">
            This page stays inside Fan Hub Vault so the record lands with the people already in the room.
          </p>
        </div>

        <div className="rounded-[1.5rem] border border-white/10 bg-background/55 p-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
            <Clock className="h-5 w-5 text-accent" />
          </div>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-accent/80">
            Before the album
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground/80">
            It did not make the album, but it still gets a moment of its own before the next chapter rolls out.
          </p>
        </div>

        <div className="rounded-[1.5rem] border border-white/10 bg-background/55 p-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
            <Play className="h-5 w-5 text-accent" fill="currentColor" />
          </div>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-accent/80">
            Direct access
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground/80">
            The track queues straight into the site player, so the vault drop feels native to the Trey Trizzy world.
          </p>
        </div>
      </div>
    </div>
  )
}
