'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowDown, Download, Pause, Play, Sparkles, Volume2, VolumeX } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuthStatus } from '@/hooks/use-auth-status'
import { siteImages } from '@/lib/site-images'
import { leaveMeBeExclusiveHref } from '@/lib/fan-exclusives'
import { PROMO_CONFIG } from '@/lib/promo-config'

export function HeroSection() {
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)
  const { authReady, isAuthenticated } = useAuthStatus()

  const primaryHref = authReady && isAuthenticated ? '/fan-hub' : '/fan-access'
  const primaryLabel = authReady && isAuthenticated ? 'Enter Fan Access' : 'Enter Fan Access'
  const supportHref = authReady && isAuthenticated ? leaveMeBeExclusiveHref : '/listen'
  const supportLabel = authReady && isAuthenticated ? 'Download Leave Me Be' : 'Stream the record'
  const supportCopy =
    authReady && isAuthenticated
      ? 'Your exclusive record is ready. Stay close while the next move takes shape.'
      : `"Oh My" sets it off. Enter Fan Access and stay close as ${PROMO_CONFIG.title} moves into view.`
  const urgencyLine =
    authReady && isAuthenticated
      ? 'You are already inside. Pull the free record, move through the rollout, and stay ready for what lands next.'
      : 'Free to enter. First access to new music, exclusive drops, and members-only downloads starts the moment you join.'
  const benefitCards = authReady && isAuthenticated
    ? [
        {
          title: 'Hear new music first',
          copy: 'Stay ahead of the next record as the Trey Trizzy rollout keeps moving.',
        },
        {
          title: 'Get exclusive drops',
          copy: 'Priority access to the moments, files, and releases that do not land everywhere else.',
        },
        {
          title: 'Download members-only tracks',
          copy: 'Pull private records like Leave Me Be directly from Fan Access.',
        },
      ]
    : [
        {
          title: 'Hear new music first',
          copy: 'Get closer to new Trey Trizzy music before the wider public catches up.',
        },
        {
          title: 'Get exclusive drops',
          copy: 'Step into premium artist-world access built around private releases and early moments.',
        },
        {
          title: 'Download members-only tracks',
          copy: 'Join free and unlock immediate access to the exclusive Leave Me Be download.',
        },
      ]

  useEffect(() => {
    const video = videoRef.current

    if (!video) return

    video.muted = true
    setIsMuted(video.muted)
    setIsPlaying(!video.paused)

    const syncMutedState = () => {
      setIsMuted(video.muted)
    }

    const syncPlayingState = () => {
      setIsPlaying(!video.paused)
    }

    video.addEventListener('volumechange', syncMutedState)
    video.addEventListener('play', syncPlayingState)
    video.addEventListener('pause', syncPlayingState)

    return () => {
      video.removeEventListener('volumechange', syncMutedState)
      video.removeEventListener('play', syncPlayingState)
      video.removeEventListener('pause', syncPlayingState)
    }
  }, [])

  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight * 0.85,
      behavior: 'smooth',
    })
  }

  const togglePlay = () => {
    if (!videoRef.current) return

    if (isPlaying) {
      videoRef.current.pause()
    } else {
      void videoRef.current.play()
    }

    setIsPlaying(!isPlaying)
  }

  const toggleMute = () => {
    const video = videoRef.current

    if (!video) return

    video.muted = !video.muted
    setIsMuted(video.muted)
  }

  return (
    <section className="landing-hero viewport-shell relative flex flex-col items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <div className="relative h-full w-full">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster={siteImages.heroDesktop}
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source src="/videos/trey-oh-my.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-background/50" />

          <button
            onClick={toggleMute}
            className="absolute bottom-3 right-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/70 md:hidden"
            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
          >
            {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Video Controls */}
      <div className="landing-hero-controls absolute bottom-4 right-4 z-20 hidden flex-wrap justify-center gap-2 md:bottom-32 md:right-8 md:flex">
        <button
          onClick={togglePlay}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/70"
          aria-label={isPlaying ? 'Pause video' : 'Play video'}
        >
          {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="ml-0.5 h-5 w-5" />}
        </button>
        <button
          onClick={toggleMute}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/70"
          aria-label={isMuted ? 'Unmute video' : 'Mute video'}
        >
          {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
        </button>
      </div>

      {/* Animated glow orbs */}
      <div className="absolute left-1/3 top-1/3 h-[500px] w-[500px] rounded-full bg-accent/8 blur-3xl animate-pulse-glow" />
      <div
        className="absolute right-1/4 -bottom-32 h-96 w-96 rounded-full bg-accent/6 blur-3xl animate-pulse-glow"
        style={{ animationDelay: '2s' }}
      />

      {/* Content */}
      <div className="landing-hero-content edge-safe-inline relative z-10 mx-auto max-w-5xl text-center">
        <div className="mb-6 animate-fade-in">
          <span className="inline-block rounded-full border border-accent/40 bg-accent/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-accent">
            Trey Trizzy | {PROMO_CONFIG.title} | {PROMO_CONFIG.releaseDate}
          </span>
        </div>

        <h1 className="landing-hero-title animate-slide-up text-balance font-serif text-6xl font-bold italic leading-none tracking-cinematic sm:text-7xl md:text-8xl lg:text-9xl">
          <span className="bg-gradient-to-r from-foreground via-foreground to-foreground/80 bg-clip-text text-transparent">
            {PROMO_CONFIG.title} arrives {PROMO_CONFIG.releaseDate}.
          </span>
        </h1>

        <p
          className="landing-hero-subtitle mx-auto mt-8 max-w-2xl animate-slide-up text-3xl font-bold text-accent drop-shadow-lg md:text-4xl"
          style={{ animationDelay: '0.1s' }}
        >
          This is not a drop. It is a shift.
        </p>

        <p
          className="landing-hero-copy mt-4 animate-slide-up text-lg text-foreground/90 md:text-xl"
          style={{ animationDelay: '0.15s' }}
        >
          {supportCopy}
        </p>

        <p
          className="mx-auto mt-4 max-w-3xl animate-slide-up text-sm leading-relaxed text-foreground/80 md:text-base"
          style={{ animationDelay: '0.18s' }}
        >
          Welcome to the <span className="font-semibold text-foreground">Trey Trizzy official website</span>, home of a Memphis independent artist and Trap R&B artist creating Utility Music™ and The Human Standard™. Explore official releases, official music videos, visuals, and the latest chapter of the Trey Trizzy sound.
        </p>

        <p
          className="landing-hero-platforms mt-3 animate-slide-up text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground"
          style={{ animationDelay: '0.2s' }}
        >
          Exclusive access | Early records | First look at the era
        </p>

        <div
          className="landing-hero-actions relative z-10 mt-12 flex flex-col items-center justify-center gap-3 animate-slide-up"
          style={{ animationDelay: '0.3s' }}
        >
          <div className="flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="group h-14 w-full rounded-full bg-foreground px-8 text-base font-semibold text-background transition-all duration-300 hover:scale-[1.02] hover:shadow-lg-dark active:scale-95 sm:w-auto sm:min-w-[240px]"
            >
              <Link href={primaryHref}>
                <Sparkles className="mr-3 h-5 w-5 transition-all group-hover:scale-110" />
                {primaryLabel}
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="group h-14 w-full rounded-full border-accent/35 bg-accent/8 px-8 text-base font-semibold text-foreground transition-all duration-300 hover:bg-accent/14 hover:shadow-md-dark active:scale-95 sm:w-auto sm:min-w-[220px]"
            >
              <Link href={supportHref}>
                {authReady && isAuthenticated ? (
                  <Download className="mr-3 h-5 w-5 transition-all group-hover:scale-110" />
                ) : (
                  <Play className="mr-3 h-5 w-5 transition-all group-hover:scale-110" fill="currentColor" />
                )}
                {supportLabel}
              </Link>
            </Button>
          </div>
        </div>

        <p
          className="mx-auto mt-5 max-w-2xl animate-slide-up text-sm leading-6 text-foreground/80"
          style={{ animationDelay: '0.35s' }}
        >
          {urgencyLine}
        </p>

        <div
          className="mx-auto mt-8 grid max-w-5xl gap-3 animate-slide-up sm:grid-cols-3"
          style={{ animationDelay: '0.38s' }}
        >
          {benefitCards.map((card) => (
            <div
              key={card.title}
              className="rounded-[1.4rem] border border-white/10 bg-[linear-gradient(180deg,rgba(14,15,24,0.82),rgba(10,10,16,0.92))] px-5 py-4 text-left shadow-[0_14px_30px_rgba(0,0,0,0.18)] backdrop-blur-md"
            >
              <p className="text-sm font-semibold text-foreground">{card.title}</p>
              <p className="mt-2 text-sm leading-6 text-foreground/72">{card.copy}</p>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={scrollToContent}
        className="landing-hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 animate-float"
        aria-label="Scroll to content"
      >
        <div className="flex flex-col items-center gap-2 text-muted-foreground/60 transition-all duration-300 hover:gap-3 hover:text-foreground">
          <span className="text-[11px] font-semibold uppercase tracking-widest">Explore</span>
          <ArrowDown className="h-5 w-5 transition-transform" />
        </div>
      </button>

      <div className="gradient-fade-up absolute bottom-0 left-0 right-0 h-40" />
    </section>
  )
}
