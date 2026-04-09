'use client'

import Image from 'next/image'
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
                {PROMO_CONFIG.releaseDate}
              </p>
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
        <div className="flex flex-col md:flex-row">
          {/* Album Cover */}
          <div className="relative w-full md:w-1/2 aspect-square md:aspect-auto">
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
          <div className="flex-1 p-6 md:p-8 flex flex-col justify-center -mt-16 md:mt-0 relative">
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
                Coming {PROMO_CONFIG.releaseDate}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
