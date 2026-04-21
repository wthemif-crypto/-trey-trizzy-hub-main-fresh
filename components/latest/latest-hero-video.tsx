'use client'

import { useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'

export function LatestHeroVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [isMuted, setIsMuted] = useState(true)

  const toggleMuted = () => {
    const video = videoRef.current

    if (!video) {
      return
    }

    const nextMutedState = !video.muted
    video.muted = nextMutedState
    setIsMuted(nextMutedState)

    void video.play().catch(() => {
      video.muted = true
      setIsMuted(true)
    })
  }

  return (
    <section className="px-6 pt-28 pb-8 md:pt-36 md:pb-10" aria-label="Current campaign hero video">
      <div className="mx-auto max-w-7xl">
        <div className="relative h-[42svh] min-h-[320px] overflow-hidden rounded-[2rem] border border-white/10 bg-black shadow-2xl shadow-black/25 md:h-[56svh] md:min-h-[520px]">
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/media/oh-my-latest-hero-poster.jpg"
          >
            <source src="/media/oh-my-latest-hero-loop.mp4" type="video/mp4" />
          </video>

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/90 to-transparent md:h-44" />

          <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-accent/90">
              Current Campaign
            </p>
            <h2 className="mt-3 max-w-2xl font-serif text-4xl font-bold italic leading-none text-white sm:text-5xl md:text-7xl">
              Oh My
            </h2>
          </div>

          <div className="absolute right-4 top-4 z-10 md:right-6 md:top-6">
            <button
              type="button"
              onClick={toggleMuted}
              aria-pressed={!isMuted}
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-black/50 px-4 text-sm font-semibold text-white shadow-lg shadow-black/20 backdrop-blur-md transition hover:bg-black/65"
            >
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              <span>{isMuted ? 'Unmute' : 'Mute'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
