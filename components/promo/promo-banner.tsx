'use client'

import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { PROMO_CONFIG, PROMO_ENABLED } from '@/lib/promo-config'
import { cn } from '@/lib/utils'

export function PromoBanner() {
  const [isVisible, setIsVisible] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)

  useEffect(() => {
    // Check if banner was dismissed this session
    const dismissed = sessionStorage.getItem(`${PROMO_CONFIG.dismissKey}-banner`)
    if (dismissed) {
      setIsDismissed(true)
      return
    }
    // Small delay for smooth entrance
    const timer = setTimeout(() => setIsVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const handleDismiss = () => {
    setIsVisible(false)
    sessionStorage.setItem(`${PROMO_CONFIG.dismissKey}-banner`, 'true')
    setTimeout(() => setIsDismissed(true), 300)
  }

  if (!PROMO_ENABLED || !PROMO_CONFIG.showBanner || isDismissed) {
    return null
  }

  return (
    <div
      className={cn(
        'fixed top-0 left-0 right-0 z-[60] transition-all duration-500 ease-out',
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
      )}
    >
      <div className="relative bg-gradient-to-r from-amber/90 via-gold/90 to-amber/90 backdrop-blur-md">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-3 py-2.5 md:py-2 text-center">
            {/* Animated accent */}
            <span className="hidden sm:inline-block h-1.5 w-1.5 rounded-full bg-background animate-pulse" />
            
            {/* Banner Content */}
            <p className="text-sm md:text-base font-medium text-background tracking-wide">
              <span className="font-semibold">{PROMO_CONFIG.title}</span>
              <span className="mx-2 opacity-60">—</span>
              <span>{PROMO_CONFIG.tagline}</span>
              <span className="mx-2 opacity-60">|</span>
              <span className="font-semibold">{PROMO_CONFIG.releaseDate}</span>
            </p>
            
            {/* Animated accent */}
            <span className="hidden sm:inline-block h-1.5 w-1.5 rounded-full bg-background animate-pulse" />
            
            {/* Dismiss Button */}
            <button
              onClick={handleDismiss}
              className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 p-1.5 rounded-full hover:bg-background/20 transition-colors"
              aria-label="Dismiss banner"
            >
              <X className="h-4 w-4 text-background" />
            </button>
          </div>
        </div>
        
        {/* Subtle shimmer effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-liquid-shimmer" />
        </div>
      </div>
    </div>
  )
}
