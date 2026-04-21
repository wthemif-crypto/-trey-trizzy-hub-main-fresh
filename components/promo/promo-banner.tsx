'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'
import { PromoCountdown } from '@/components/promo/promo-countdown'
import { PROMO_CONFIG, PROMO_ENABLED } from '@/lib/promo-config'
import { cn } from '@/lib/utils'

export function PromoBanner() {
  const [isVisible, setIsVisible] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)

  useEffect(() => {
    const dismissed = sessionStorage.getItem(`${PROMO_CONFIG.dismissKey}-banner`)

    if (dismissed) {
      setIsDismissed(true)
      return
    }

    const timer = window.setTimeout(() => setIsVisible(true), 100)
    return () => window.clearTimeout(timer)
  }, [])

  const handleDismiss = () => {
    setIsVisible(false)
    sessionStorage.setItem(`${PROMO_CONFIG.dismissKey}-banner`, 'true')
    window.setTimeout(() => setIsDismissed(true), 300)
  }

  if (!PROMO_ENABLED || !PROMO_CONFIG.showBanner || isDismissed) {
    return null
  }

  return (
    <div
      className={cn(
        'fixed left-0 right-0 top-0 z-[60] transition-all duration-500 ease-out',
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0',
      )}
    >
      <div className="mobile-safe-banner relative bg-gradient-to-r from-amber/90 via-gold/90 to-amber/90 backdrop-blur-md">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-center gap-2 py-2.5 pr-10 text-center md:flex-row md:gap-3 md:py-2">
            <div className="relative hidden h-10 w-10 overflow-hidden rounded-xl border border-background/20 shadow-lg sm:block">
              <Image
                src={PROMO_CONFIG.coverImage}
                alt={`${PROMO_CONFIG.title} cover art`}
                fill
                className="object-cover"
                sizes="40px"
              />
            </div>

            <span className="hidden h-1.5 w-1.5 rounded-full bg-background animate-pulse sm:inline-block" />

            <p className="text-sm font-medium tracking-wide text-background md:text-base">
              <span className="font-semibold">{PROMO_CONFIG.title}</span>
              <span className="mx-2 opacity-60">-</span>
              <span>{PROMO_CONFIG.tagline}</span>
              <span className="mx-2 opacity-60">|</span>
              <span className="font-semibold">Midnight April 23</span>
            </p>

            <PromoCountdown variant="banner" />

            <span className="hidden h-1.5 w-1.5 rounded-full bg-background animate-pulse sm:inline-block" />

            <button
              onClick={handleDismiss}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1.5 transition-colors hover:bg-background/20 md:right-4"
              aria-label="Dismiss banner"
            >
              <X className="h-4 w-4 text-background" />
            </button>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-liquid-shimmer" />
        </div>
      </div>
    </div>
  )
}
