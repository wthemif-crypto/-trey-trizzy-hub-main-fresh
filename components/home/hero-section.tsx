'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { siteSettings } from '@/lib/data'
import { Play, Pause, Volume2, VolumeX, Headphones, ArrowDown } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function HeroSection() {
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)

  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight * 0.85,
      behavior: 'smooth'
    })
  }

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  return (
    <section className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/trey-oh-my.mp4" type="video/mp4" />
        </video>
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-background/50" />
      </div>

      {/* Video Controls */}
      <div className="absolute bottom-24 md:bottom-32 right-4 md:right-8 z-20 flex gap-2">
        <button
          onClick={togglePlay}
          className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
          aria-label={isPlaying ? "Pause video" : "Play video"}
        >
          {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
        </button>
        <button
          onClick={toggleMute}
          className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
          aria-label={isMuted ? "Unmute video" : "Mute video"}
        >
          {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </button>
      </div>
      
      {/* Animated glow orbs - premium positioning */}
      <div className="absolute left-1/3 top-1/3 h-[500px] w-[500px] rounded-full bg-accent/8 blur-3xl animate-pulse-glow" />
      <div className="absolute right-1/4 -bottom-32 h-96 w-96 rounded-full bg-accent/6 blur-3xl animate-pulse-glow" style={{ animationDelay: '2s' }} />
      
      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        {/* Accent badge */}
        <div className="animate-fade-in mb-6">
          <span className="inline-block rounded-full border border-accent/40 bg-accent/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-accent">
            ✦ New Single Out Now
          </span>
        </div>

        {/* Artist name - premium typography */}
        <h1 className="animate-slide-up font-serif text-6xl font-bold italic tracking-cinematic sm:text-7xl md:text-8xl lg:text-9xl text-balance leading-none">
          <span className="bg-gradient-to-r from-foreground via-foreground to-foreground/80 bg-clip-text text-transparent">
            {siteSettings.artistName}
          </span>
        </h1>
        
        {/* Single Title */}
        <p 
          className="mx-auto mt-8 max-w-2xl text-3xl md:text-4xl font-bold text-accent animate-slide-up drop-shadow-lg"
          style={{ animationDelay: '0.1s' }}
        >
          &quot;OH MY&quot;
        </p>
        
        {/* Streaming platforms */}
        <p 
          className="mt-4 text-lg md:text-xl text-foreground/90 animate-slide-up"
          style={{ animationDelay: '0.15s' }}
        >
          Single Out Now on All Streaming Platforms
        </p>
        
        {/* Platform list */}
        <p 
          className="mt-3 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground animate-slide-up"
          style={{ animationDelay: '0.2s' }}
        >
          Spotify • Apple Music • YouTube Music • Tidal • Amazon Music
        </p>

        {/* CTA Buttons - premium styling */}
        <div 
          className="mt-12 flex flex-col items-center justify-center gap-3 sm:gap-4 sm:flex-row animate-slide-up"
          style={{ animationDelay: '0.3s' }}
        >
          <Button 
            asChild 
            size="lg"
            className="group h-14 min-w-[200px] rounded-full bg-foreground px-8 text-base font-semibold text-background transition-all duration-300 hover:scale-110 hover:shadow-lg-dark active:scale-95"
          >
            <Link href="/listen">
              <Headphones className="mr-3 h-5 w-5 transition-all group-hover:scale-125 group-hover:mr-4" />
              Listen Now
            </Link>
          </Button>
          <Button 
            asChild 
            variant="outline"
            size="lg"
            className="group h-14 min-w-[200px] rounded-full border-accent/40 bg-accent/5 px-8 text-base font-semibold text-foreground transition-all duration-300 hover:scale-110 hover:bg-accent/15 hover:shadow-md-dark active:scale-95"
          >
            <Link href="/watch">
              <Play className="mr-3 h-5 w-5 transition-all group-hover:scale-125 group-hover:mr-4 fill-current" />
              Watch Now
            </Link>
          </Button>
        </div>
      </div>

      {/* Scroll indicator - elegant animation */}
      <button 
        onClick={scrollToContent}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float"
        aria-label="Scroll to content"
      >
        <div className="flex flex-col items-center gap-2 text-muted-foreground/60 transition-all duration-300 hover:text-foreground hover:gap-3">
          <span className="text-[11px] font-semibold uppercase tracking-widest">Explore</span>
          <ArrowDown className="h-5 w-5 transition-transform" />
        </div>
      </button>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 gradient-fade-up" />
    </section>
  )
}
