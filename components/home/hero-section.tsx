'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowDown, Download, Pause, Play, Sparkles, Volume2, VolumeX, Lock, Crown, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuthStatus } from '@/hooks/use-auth-status'
import { siteImages } from '@/lib/site-images'
import { leaveMeBeExclusiveHref } from '@/lib/fan-exclusives'
import { PROMO_CONFIG } from '@/lib/promo-config'
import { PromoCountdown } from '@/components/promo/promo-countdown'

interface HeroSectionProps {
  heroHeadline?: string
  heroSubheadline?: string
  heroPosterImage?: string
}

// Birthday is April 23 - the release day!
const TREY_TRIZZY_BIRTHDAY = 'April 23'
const EXCLUSIVE_WINDOW_DAYS = 7

export function HeroSection({
  heroHeadline,
  heroSubheadline,
  heroPosterImage,
}: HeroSectionProps) {
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)
  const { authReady, isAuthenticated } = useAuthStatus()

  // Premiere-focused messaging
  const isPreRelease = new Date(PROMO_CONFIG.countdownTarget).getTime() > Date.now()
  
  const primaryHref = authReady && isAuthenticated ? '/the-consultation' : '/fan-access'
  const primaryLabel = authReady && isAuthenticated ? 'Enter The Consultation' : 'Create Account to Unlock'
  
  const supportHref = authReady && isAuthenticated ? leaveMeBeExclusiveHref : '/listen'
  const supportLabel = authReady && isAuthenticated ? 'Download Leave Me Be' : 'Stream the record'
  
  const supportCopy = authReady && isAuthenticated
    ? 'Your exclusive experience awaits. The Consultation is available first on TreyTrizzy.com.'
    : `Create a free account to unlock The Consultation — available exclusively here for the first ${EXCLUSIVE_WINDOW_DAYS} days.`
  
  const urgencyLine = authReady && isAuthenticated
    ? 'You are inside. Experience the full EP before it lands anywhere else.'
    : 'Streaming platforms: April 30. Create your account now for exclusive early access.'

  // Override headline for premiere
  const resolvedHeadline = 'The Consultation'
  const resolvedSubheadline = isPreRelease 
    ? 'World Premiere | Birthday Release'
    : 'Out Now — Exclusive Early Access'

  const benefitCards = authReady && isAuthenticated
    ? [
        {
          title: 'Stream the Full EP',
          copy: 'Experience The Consultation in full — 7 tracks of exclusive audio.',
        },
        {
          title: 'First 7 Days Only',
          copy: 'This exclusive window lasts 7 days before wider release.',
        },
        {
          title: 'Birthday Release',
          copy: 'Released on Trey Trizzy\'s birthday — a special moment.',
        },
      ]
    : [
        {
          title: 'Exclusive Premiere',
          copy: 'Hear The Consultation first on TreyTrizzy.com before anyone else.',
        },
        {
          title: 'Create Account to Unlock',
          copy: 'Free account required. Your exclusive access starts here.',
        },
        {
          title: 'Limited Early Access',
          copy: 'First 7 days only. Streaming platforms unlock April 30.',
        },
      ]

  useEffect(() => {
    const video = videoRef.current

    if (!video) return

    video.muted = true
    video.defaultMuted = true
    video.playsInline = true
    setIsMuted(video.muted)
    setIsPlaying(!video.paused)

    const attemptPlayback = () => {
      video.muted = true
      video.defaultMuted = true

      const playPromise = video.play()
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          setIsPlaying(false)
        })
      }
    }

    const syncMutedState = () => {
      setIsMuted(video.muted)
    }

    const syncPlayingState = () => {
      setIsPlaying(!video.paused)
    }

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && video.paused) {
        attemptPlayback()
      }
    }

    attemptPlayback()
    video.addEventListener('volumechange', syncMutedState)
    video.addEventListener('play', syncPlayingState)
    video.addEventListener('pause', syncPlayingState)
    video.addEventListener('loadedmetadata', attemptPlayback)
    video.addEventListener('canplay', attemptPlayback)
    window.addEventListener('pageshow', attemptPlayback)
    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      video.removeEventListener('volumechange', syncMutedState)
      video.removeEventListener('play', syncPlayingState)
      video.removeEventListener('pause', syncPlayingState)
      video.removeEventListener('loadedmetadata', attemptPlayback)
      video.removeEventListener('canplay', attemptPlayback)
      window.removeEventListener('pageshow', attemptPlayback)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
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
            webkit-playsinline="true"
            disablePictureInPicture
            preload="auto"
            poster={heroPosterImage || siteImages.heroDesktop}
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source src="/videos/trey-oh-my.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-background/50" />

          <div className="absolute bottom-3 right-3 z-20 flex items-center gap-2 md:hidden">
            {!isPlaying && (
              <button
                onClick={togglePlay}
                className="flex h-10 min-w-10 items-center justify-center rounded-full border border-white/20 bg-black/55 px-3 text-white backdrop-blur-sm transition-colors hover:bg-black/70"
                aria-label="Play video"
              >
                <Play className="ml-0.5 h-5 w-5" fill="currentColor" />
              </button>
            )}
            <button
              onClick={toggleMute}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/70"
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            >
              {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
            </button>
          </div>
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
        {/* Premiere Badge */}
        <div className="mb-6 animate-fade-in">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/10 px-5 py-2 text-xs font-semibold uppercase tracking-widest text-gold glow-text">
            <Crown className="h-3.5 w-3.5" />
            World Premiere
            <span className="mx-1 text-gold/40">|</span>
            {TREY_TRIZZY_BIRTHDAY} Birthday Release
          </span>
        </div>

        <h1 className="landing-hero-title animate-slide-up text-balance font-serif text-6xl font-bold italic leading-none tracking-cinematic sm:text-7xl md:text-8xl lg:text-9xl">
          <span className="bg-gradient-to-r from-foreground via-foreground to-foreground/80 bg-clip-text text-transparent">
            {resolvedHeadline}
          </span>
        </h1>

        <p
          className="landing-hero-subtitle mx-auto mt-8 max-w-2xl animate-slide-up text-3xl font-bold text-gold drop-shadow-lg md:text-4xl"
          style={{ animationDelay: '0.1s' }}
        >
          {resolvedSubheadline}
        </p>

        {/* Countdown for pre-release */}
        {isPreRelease && (
          <div className="mx-auto mt-6 animate-slide-up" style={{ animationDelay: '0.15s' }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/8 px-4 py-2">
              <Clock className="h-4 w-4 text-gold" />
              <span className="text-sm font-medium text-gold/90">Premiere in</span>
              <PromoCountdown variant="compact" className="ml-1" />
            </div>
          </div>
        )}

        <p
          className="landing-hero-copy mt-6 animate-slide-up text-lg text-foreground/90 md:text-xl"
          style={{ animationDelay: '0.18s' }}
        >
          {supportCopy}
        </p>

        <p
          className="mx-auto mt-3 max-w-3xl animate-slide-up text-sm leading-relaxed text-foreground/80 md:text-base"
          style={{ animationDelay: '0.2s' }}
        >
          <span className="font-semibold text-gold">Available first on TreyTrizzy.com</span> — The exclusive premiere window lasts {EXCLUSIVE_WINDOW_DAYS} days.
        </p>

        <p
          className="landing-hero-platforms mt-3 animate-slide-up text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground"
          style={{ animationDelay: '0.22s' }}
        >
          Streaming platforms coming April 30
        </p>

        <div
          className="landing-hero-actions relative z-10 mt-12 flex flex-col items-center justify-center gap-3 animate-slide-up"
          style={{ animationDelay: '0.3s' }}
        >
          <div className="flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="group h-14 w-full rounded-full bg-gradient-to-r from-gold via-amber to-gold px-8 text-base font-semibold text-background shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl-dark active:scale-95 sm:w-auto sm:min-w-[280px]"
            >
              <Link href={primaryHref}>
                {authReady && isAuthenticated ? (
                  <Crown className="mr-3 h-5 w-5 transition-all group-hover:scale-110" />
                ) : (
                  <Lock className="mr-3 h-5 w-5 transition-all group-hover:scale-110" />
                )}
                {primaryLabel}
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="group h-14 w-full rounded-full border-gold/35 bg-gold/8 px-8 text-base font-semibold text-foreground transition-all duration-300 hover:bg-gold/14 hover:shadow-md-dark active:scale-95 sm:w-auto sm:min-w-[220px]"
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
              className="rounded-[1.4rem] border border-gold/15 bg-[linear-gradient(180deg,rgba(20,18,10,0.82),rgba(12,10,6,0.92))] px-5 py-4 text-left shadow-[0_14px_30px_rgba(0,0,0,0.18)] backdrop-blur-md"
            >
              <p className="text-sm font-semibold text-gold">{card.title}</p>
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
