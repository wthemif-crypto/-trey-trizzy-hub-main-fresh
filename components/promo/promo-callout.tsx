'use client'

import Image from 'next/image'
import { PromoCountdown } from '@/components/promo/promo-countdown'
import { PROMO_CONFIG, PROMO_ENABLED } from '@/lib/promo-config'
import { cn } from '@/lib/utils'

interface PromoCalloutProps {
  variant?: 'compact' | 'full'
  className?: string
}

export function PromoCallout({ variant = 'compact', className }: PromoCalloutProps) {
  if (!PROMO_ENABLED || !PROMO_CONFIG.showCallouts) {
    return null
  }

  if (variant === 'compact') {
    return (
      <div className={cn('w-full', className)}>
        <div className="glass-card rounded-2xl p-4 md:p-6">
          <div className="flex items-center gap-4">
            {/* Album Cover */}
            <div className="relative h-20 w-20 md:h-24 md:w-24 flex-shrink-0 rounded-xl overflow-hidden shadow-md-liquid">
              <Image
                src={PROMO_CONFIG.coverImage}
                alt={`${PROMO_CONFIG.title} by ${PROMO_CONFIG.artist}`}
                fill
                className="object-cover"
                sizes="96px"
              />
            </div>
            
            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-gold/15 border border-gold/20 mb-2">
                <span className="h-1 w-1 rounded-full bg-gold animate-pulse" />
                <span className="text-[10px] font-medium text-gold uppercase tracking-wider">
                  {PROMO_CONFIG.tagline}
                </span>
              </div>
              <h3 className="text-lg md:text-xl font-serif font-bold text-foreground truncate">
                {PROMO_CONFIG.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                Midnight April 23
              </p>
              <PromoCountdown className="mt-3" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Full variant - larger promotional card
  return (
    <div className={cn('w-full', className)}>
      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="promo-callout-full flex flex-col md:flex-row">
          {/* Album Cover */}
          <div className="promo-callout-cover relative aspect-square w-full md:w-1/2 md:aspect-auto">
            <Image
              src={PROMO_CONFIG.coverImage}
              alt={`${PROMO_CONFIG.title} by ${PROMO_CONFIG.artist}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {/* Gradient for mobile */}
            <div className="md:hidden absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>
          
          {/* Content */}
          <div className="promo-callout-body relative -mt-16 flex flex-1 flex-col justify-center p-6 md:mt-0 md:p-8">
            {/* Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 border border-gold/20 w-fit mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
              <span className="text-xs font-medium text-gold uppercase tracking-wider">
                {PROMO_CONFIG.tagline}
              </span>
            </div>
            
            {/* Title */}
            <h3 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-2 text-balance">
              {PROMO_CONFIG.title}
            </h3>
            
            {/* Artist */}
            <p className="text-lg text-muted-foreground mb-4">
              {PROMO_CONFIG.artist}
            </p>
            
            {/* Release Date */}
            <div className="flex items-center gap-2 text-gold">
              <span className="text-sm font-semibold uppercase tracking-wider">
                Counting down to midnight April 23
              </span>
            </div>

            <PromoCountdown variant="panel" className="mt-6" />
          </div>
        </div>
      </div>
    </div>
  )
}
