'use client'

import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import Image from 'next/image'
import { PromoCountdown } from '@/components/promo/promo-countdown'
import { PROMO_CONFIG, PROMO_ENABLED } from '@/lib/promo-config'
import { cn } from '@/lib/utils'

export function PromoModal() {
  const [isVisible, setIsVisible] = useState(false)
  const [shouldRender, setShouldRender] = useState(false)

  useEffect(() => {
    // Check if modal was already dismissed
    const dismissed = localStorage.getItem(`${PROMO_CONFIG.dismissKey}-modal`)
    if (dismissed) {
      return
    }

    // Show modal after delay
    const timer = setTimeout(() => {
      setShouldRender(true)
      // Small delay for animation
      setTimeout(() => setIsVisible(true), 50)
    }, PROMO_CONFIG.modalDelayMs)

    return () => clearTimeout(timer)
  }, [])

  const handleDismiss = () => {
    setIsVisible(false)
    localStorage.setItem(`${PROMO_CONFIG.dismissKey}-modal`, 'true')
    setTimeout(() => setShouldRender(false), 400)
  }

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleDismiss()
    }
  }

  if (!PROMO_ENABLED || !PROMO_CONFIG.showModal || !shouldRender) {
    return null
  }

  return (
    <div
      className={cn(
        'promo-modal-shell fixed inset-0 z-[100] flex items-center justify-center transition-all duration-400',
        isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      )}
      onClick={handleBackdropClick}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-md" />
      
      {/* Modal */}
      <div
        className={cn(
          'promo-modal-card relative w-full max-w-md transform transition-all duration-400 ease-out',
          isVisible ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-4'
        )}
      >
        <div className="glass-strong rounded-2xl overflow-hidden shadow-xl-liquid">
          {/* Close Button */}
          <button
            onClick={handleDismiss}
            className="absolute top-3 right-3 z-10 p-2 rounded-full bg-background/60 backdrop-blur-sm hover:bg-background/80 transition-colors"
            aria-label="Close"
          >
            <X className="h-5 w-5 text-foreground" />
          </button>
          
          {/* Album Cover */}
          <div className="relative aspect-square w-full">
            <Image
              src={PROMO_CONFIG.coverImage}
              alt={`${PROMO_CONFIG.title} by ${PROMO_CONFIG.artist}`}
              fill
              className="object-cover"
              sizes="(max-width: 448px) 100vw, 448px"
              priority
            />
            {/* Gradient overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
          </div>
          
          {/* Content */}
          <div className="relative px-6 pb-6 -mt-24">
            {/* Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/20 border border-gold/30 mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
              <span className="text-xs font-medium text-gold uppercase tracking-wider">
                {PROMO_CONFIG.tagline}
              </span>
            </div>
            
            {/* Title */}
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-1 text-balance">
              {PROMO_CONFIG.title}
            </h2>
            
            {/* Artist */}
            <p className="text-lg text-muted-foreground mb-4">
              {PROMO_CONFIG.artist}
            </p>
            
            {/* Subtext */}
            <p className="text-sm text-muted-foreground mb-6">
              {PROMO_CONFIG.modalSubtext}
            </p>

            <div className="mb-6">
              <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.22em] text-gold/80">
                Countdown to midnight April 23
              </p>
              <PromoCountdown variant="panel" />
            </div>
            
            {/* CTA Button */}
            {PROMO_CONFIG.ctaUrl ? (
              <a
                href={PROMO_CONFIG.ctaUrl}
                className="flex items-center justify-center w-full py-3 px-6 rounded-xl bg-gold text-background font-semibold hover:bg-gold-muted transition-colors"
              >
                {PROMO_CONFIG.ctaText}
              </a>
            ) : (
              <div className="flex items-center justify-center w-full py-3 px-6 rounded-xl bg-gold/20 border border-gold/30 text-gold font-semibold">
                {PROMO_CONFIG.ctaText}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
