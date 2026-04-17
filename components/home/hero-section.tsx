'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'
import { ArrowDown, Pause, Play, Sparkles, Volume2, VolumeX } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuthStatus } from '@/hooks/use-auth-status'
import { siteImages } from '@/lib/site-images'
import { siteSettings } from '@/lib/data'
import { leaveMeBeExclusiveHref } from '@/lib/fan-exclusives'
import { PROMO_CONFIG } from '@/lib/promo-config'

export function HeroSection() {
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)
  const { authReady, isAuthenticated } = useAuthStatus()

  const primaryHref = authReady && isAuthenticated ? '/fan-hub' : '/fan-access'
  const primaryLabel = authReady && isAuthenticated ? 'Enter Fan Hub' : 'Join Free'
  const supportHref = authReady && isAuthenticated ? leaveMeBeExclusiveHref : '/listen'
  const supportLabel = authReady && isAuthenticated ? 'Download Leave Me Be' : 'Listen to "Oh My"'
  const supportCopy =
    authReady && isAuthenticated
      ? 'Your exclusive track is ready. Grab it while you wait for new music.'
      : `"Oh My" is out now. Join Fan Access to hear new tracks first when ${PROMO_CONFIG.title} drops.`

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
    if (!videoRef.current) return

    videoRef.current.muted = !isMuted
    setIsMuted(!isMuted)
  }

  return (
    <section className="landing-hero viewport-shell relative flex flex-col items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0">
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
      </div>

      {/* Video Controls */}
      <div className="landing-hero-controls absolute inset-x-4 bottom-4 z-20 flex flex-wrap justify-center gap-2 md:bottom-32 md:left-auto md:right-8">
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
            {siteSettings.artistName} | New EP {PROMO_CONFIG.releaseDate}
          </span>
        </div>

        <h1 className="landing-hero-title animate-slide-up text-balance font-serif text-6xl font-bold italic leading-none tracking-cinematic sm:text-7xl md:text-8xl lg:text-9xl">
          <span className="bg-gradient-to-r from-foreground via-foreground to-foreground/80 bg-clip-text text-transparent">
            {PROMO_CONFIG.title} drops {PROMO_CONFIG.releaseDate}.
          </span>
        </h1>

        <p
          className="landing-hero-subtitle mx-auto mt-8 max-w-2xl animate-slide-up text-3xl font-bold text-accent drop-shadow-lg md:text-4xl"
          style={{ animationDelay: '0.1s' }}
        >
          Be the first to hear it.
        </p>

        <p
          className="landing-hero-copy mt-4 animate-slide-up text-lg text-foreground/90 md:text-xl"
          style={{ animationDelay: '0.15s' }}
        >
          {supportCopy}
        </p>

        <p
          className="landing-hero-platforms mt-3 animate-slide-up text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground"
          style={{ animationDelay: '0.2s' }}
        >
          Free to join | Early access | Exclusive tracks
        </p>

        <div
          className="landing-hero-actions mt-12 flex flex-col items-center justify-center gap-3 animate-slide-up"
          style={{ animationDelay: '0.3s' }}
        >
          <Button
            asChild
            size="lg"
            className="group h-14 w-full rounded-full bg-foreground px-8 text-base font-semibold text-background transition-all duration-300 hover:scale-110 hover:shadow-lg-dark active:scale-95 sm:w-auto sm:min-w-[220px]"
          >
            <Link href={primaryHref}>
              <Sparkles className="mr-3 h-5 w-5 transition-all group-hover:mr-4 group-hover:scale-125" />
              {primaryLabel}
            </Link>
          </Button>
        </div>

        <p
          className="mt-5 animate-slide-up text-sm text-foreground/75"
          style={{ animationDelay: '0.35s' }}
        >
          Or{' '}
          <Link
            href={supportHref}
            className="font-semibold text-foreground underline decoration-accent/40 underline-offset-4"
          >
            {supportLabel}
          </Link>
        </p>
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
