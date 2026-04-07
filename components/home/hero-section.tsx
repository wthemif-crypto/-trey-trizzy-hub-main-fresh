'use client'

import Link from 'next/link'
import { siteSettings } from '@/lib/data'
import { Play, Headphones, ArrowDown } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function HeroSection() {
  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight * 0.85,
      behavior: 'smooth'
    })
  }

  return (
    <section className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background/90" />
      
      {/* Animated glow orbs */}
      <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-accent/5 blur-3xl animate-pulse-glow" />
      <div className="absolute right-1/4 bottom-1/4 h-64 w-64 rounded-full bg-accent/10 blur-3xl animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
      
      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        {/* Artist name */}
        <h1 className="animate-slide-up font-serif text-5xl font-bold italic tracking-tight sm:text-7xl md:text-8xl lg:text-9xl">
          <span className="text-balance">{siteSettings.artistName}</span>
        </h1>
        
        {/* Tagline */}
        <p 
          className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl md:text-2xl animate-slide-up"
          style={{ animationDelay: '0.1s' }}
        >
          {siteSettings.heroSubheadline}
        </p>
        
        {/* Hero headline */}
        <p 
          className="mt-4 text-sm font-medium uppercase tracking-[0.3em] text-accent animate-slide-up"
          style={{ animationDelay: '0.2s' }}
        >
          {siteSettings.heroHeadline}
        </p>

        {/* CTA Buttons */}
        <div 
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row animate-slide-up"
          style={{ animationDelay: '0.3s' }}
        >
          <Button 
            asChild 
            size="lg"
            className="group h-14 min-w-[180px] rounded-full bg-foreground px-8 text-base font-semibold text-background transition-all hover:scale-105 hover:bg-foreground/90"
          >
            <Link href="/listen">
              <Headphones className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" />
              Listen Now
            </Link>
          </Button>
          <Button 
            asChild 
            variant="outline"
            size="lg"
            className="group h-14 min-w-[180px] rounded-full border-border/50 bg-transparent px-8 text-base font-semibold transition-all hover:scale-105 hover:bg-secondary"
          >
            <Link href="/watch">
              <Play className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" />
              Watch Now
            </Link>
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <button 
        onClick={scrollToContent}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float"
        aria-label="Scroll to content"
      >
        <div className="flex flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-foreground">
          <span className="text-xs font-medium uppercase tracking-wider">Explore</span>
          <ArrowDown className="h-5 w-5" />
        </div>
      </button>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}
