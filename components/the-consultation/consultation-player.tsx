'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import {
  Disc3,
  Headphones,
  Lock,
  Loader2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { usePlayer } from '@/contexts/player-context'
import { cn } from '@/lib/utils'

// Consultation track data paired with mapped premiere visuals
const CONSULTATION_TRACKS = [
  { id: 'consultation-01', title: 'Cap A Taurus', duration: 234, slug: 'cap-a-taurus', image: '/images/consultation/lookbook/01-cap-a-taurus.png' },
  { id: 'consultation-02', title: 'Oh My', duration: 198, slug: 'oh-my', image: '/images/consultation/lookbook/02-oh-my.png' },
  { id: 'consultation-03', title: 'Neither Did I', duration: 212, slug: 'neither-did-i', image: '/images/consultation/lookbook/03-neither-did-i.png' },
  { id: 'consultation-04', title: 'Somebody', duration: 245, slug: 'somebody', image: '/images/consultation/lookbook/04-somebody.png' },
  { id: 'consultation-05', title: 'Understand It', duration: 267, slug: 'understand-it', image: '/images/consultation/lookbook/05-understand-it.png' },
  { id: 'consultation-06', title: 'Lemon', duration: 223, slug: 'lemon', image: '/images/consultation/lookbook/06-lemon.png' },
  { id: 'consultation-07', title: 'Take Me', duration: 238, slug: 'take-me', image: '/images/consultation/lookbook/07-take-me.png' },
  { id: 'consultation-08', title: 'After The Damage', duration: 256, slug: 'after-the-damage', image: '/images/consultation/lookbook/08-after-the-damage.png' },
  { id: 'consultation-09', title: 'Take Me Back', duration: 278, slug: 'take-me-back', image: '/images/consultation/lookbook/09-take-me-back.png' },
  { id: 'consultation-10', title: 'Ion Really Like', duration: 289, slug: 'ion-really-like', image: '/images/consultation/lookbook/10-ion-really-like.png' },
  { id: 'consultation-11', title: 'Oracle', duration: 312, slug: 'oracle', image: '/images/consultation/lookbook/11-oracle.png' },
  { id: 'consultation-12', title: 'No Symptoms', duration: 198, slug: 'no-symptoms', image: '/images/consultation/lookbook/12-no-symptoms.png' },
]

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

export function ConsultationPlayer() {
  const {
    currentTrack,
    isPlaying,
    pause,
    resume,
    audioState,
    isAuthenticated,
  } = usePlayer()

  const [currentTrackIndex, setCurrentTrackIndex] = useState(0)

  // Check if any Consultation track is currently playing
  const isConsultationPlaying = currentTrack?.id?.startsWith('consultation-')

  useEffect(() => {
    if (!currentTrack?.id?.startsWith('consultation-')) {
      return
    }

    const matchedIndex = CONSULTATION_TRACKS.findIndex((track) => track.id === currentTrack.id)
    if (matchedIndex >= 0) {
      setCurrentTrackIndex(matchedIndex)
    }
  }, [currentTrack?.id])

  const handlePlay = () => {
    if (isConsultationPlaying && isPlaying) {
      pause()
      return
    }

    if (isConsultationPlaying) {
      void resume()
      return
    }

    // Start playing Consultation tracks from current index
    // For now, we'll simulate playback since actual audio URLs aren't set up
    setCurrentTrackIndex(0)
  }

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % CONSULTATION_TRACKS.length)
  }

  const handlePrevious = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + CONSULTATION_TRACKS.length) % CONSULTATION_TRACKS.length)
  }

  const currentTrackData = CONSULTATION_TRACKS[currentTrackIndex]

  if (!isAuthenticated) {
    return (
      <div className="rounded-[2rem] border border-gold/20 bg-[linear-gradient(135deg,rgba(26,20,9,0.92),rgba(10,10,14,0.98))] p-6 shadow-xl-dark md:p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-gold/10">
            <Headphones className="h-6 w-6 text-gold" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold/80">
              Exclusive premiere
            </p>
            <p className="font-serif text-xl font-bold italic text-foreground">
              The Consultation
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <div className="overflow-hidden rounded-[1.6rem] border border-gold/20 bg-black/35">
            <img
              src={CONSULTATION_TRACKS[0].image}
              alt={`${CONSULTATION_TRACKS[0].title} now streaming artwork`}
              className="block h-56 w-full object-cover object-top sm:h-72"
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-foreground/60">Track 1 of {CONSULTATION_TRACKS.length}</span>
            <span className="text-foreground/40">{formatDuration(CONSULTATION_TRACKS[0].duration)}</span>
          </div>
          
          <div className="relative h-2 overflow-hidden rounded-full bg-white/10">
            <div className="absolute h-full w-1/4 rounded-full bg-gold/60" />
          </div>

          <p className="text-base leading-relaxed text-foreground/78">
            The Consultation is a 12-track journey through growth, pain, clarity, and healing. 
            Stream the full project exclusively here during the site-first window.
          </p>

          <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/50">
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
              12 tracks
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
              Site-first exclusive
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
              Birthday release
            </span>
          </div>
        </div>

        <div className="mt-8">
          <Button
            asChild
            size="lg"
            className="h-14 w-full rounded-full bg-gradient-to-r from-gold via-amber to-gold px-6 text-base font-semibold text-background"
          >
            <Link href="/auth/login">
              <Lock className="mr-2 h-5 w-5" />
              Unlock Full Streaming
            </Link>
          </Button>
          <p className="mt-3 text-center text-xs text-foreground/50">
            Create a free account or log in to access the full Consultation stream
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-[2rem] border border-gold/20 bg-[linear-gradient(135deg,rgba(26,20,9,0.92),rgba(10,10,14,0.98))] p-6 shadow-xl-dark md:p-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-gold/10">
            <Disc3 className={cn('h-6 w-6 text-gold', isPlaying && 'animate-spin-slow')} />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold/80">
              Now streaming
            </p>
            <p className="font-serif text-xl font-bold italic text-foreground">
              The Consultation
            </p>
          </div>
        </div>
        <div className="rounded-full border border-gold/20 bg-gold/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold/70">
          Exclusive
        </div>
      </div>

      {/* Track Info */}
      <div className="mt-8">
        <div className="overflow-hidden rounded-[1.9rem] border border-gold/25 bg-[linear-gradient(180deg,rgba(20,16,10,0.7),rgba(8,8,12,0.95))] p-2 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
          <img
            src={currentTrackData.image}
            alt={`${currentTrackData.title} now streaming artwork`}
            className="block h-64 w-full rounded-[1.35rem] object-cover object-top sm:h-80"
          />
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="mt-4 text-foreground/60">
            Track {currentTrackIndex + 1} of {CONSULTATION_TRACKS.length}
          </span>
          <span className="mt-4 text-foreground/40">{formatDuration(currentTrackData.duration)}</span>
        </div>

        {/* Progress bar */}
        <div className="mt-3 relative h-2 overflow-hidden rounded-full bg-white/10">
          <div 
            className="absolute h-full rounded-full bg-gradient-to-r from-gold via-amber to-gold transition-all duration-300"
            style={{ width: isPlaying ? '35%' : '0%' }}
          />
        </div>

        <h3 className="mt-4 font-serif text-2xl font-bold italic text-foreground">
          {currentTrackData.title}
        </h3>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-gold/20 bg-gold/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold/85">
            Now Playing
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-foreground/60">
            From The Consultation
          </span>
        </div>
      </div>

      {/* Playback Controls */}
      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          onClick={handlePrevious}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground/70 transition-all hover:border-gold/30 hover:bg-gold/10 hover:text-gold"
        >
          <SkipBack className="h-5 w-5" />
        </button>

        <button
          onClick={handlePlay}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-gold via-amber to-gold text-background shadow-lg transition-all hover:scale-105 hover:shadow-xl-dark"
        >
          {audioState === 'loading' ? (
            <Loader2 className="h-7 w-7 animate-spin" />
          ) : isConsultationPlaying && isPlaying ? (
            <Pause className="h-7 w-7 fill-current" />
          ) : (
            <Play className="h-7 w-7 fill-current ml-1" />
          )}
        </button>

        <button
          onClick={handleNext}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground/70 transition-all hover:border-gold/30 hover:bg-gold/10 hover:text-gold"
        >
          <SkipForward className="h-5 w-5" />
        </button>
      </div>

      {/* Track List Preview */}
      <div className="mt-8 border-t border-white/10 pt-6">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-foreground/50">
          Up next
        </p>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {CONSULTATION_TRACKS.slice(currentTrackIndex + 1, currentTrackIndex + 4).map((track) => (
            <div
              key={track.id}
              className="flex items-center justify-between gap-3 rounded-lg bg-white/5 px-3 py-2 text-sm"
            >
              <div className="flex min-w-0 items-center gap-3">
                <img
                  src={track.image}
                  alt={`${track.title} queued artwork`}
                  className="h-11 w-11 rounded-lg object-cover object-top"
                />
                <span className="truncate text-foreground/80">{track.title}</span>
              </div>
              <span className="text-foreground/40">{formatDuration(track.duration)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* CTA to Fan Hub */}
      <div className="mt-6 border-t border-white/10 pt-4">
        <Button asChild variant="ghost" className="w-full h-10 text-sm text-foreground/60 hover:text-gold">
          <Link href="/fan-hub">
            Open full player in Fan Hub
            <SkipForward className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  )
}
