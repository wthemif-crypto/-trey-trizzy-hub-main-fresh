'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Crown, Lock } from 'lucide-react'
import { useAuthStatus } from '@/hooks/use-auth-status'
import { PROMO_CONFIG, PROMO_ENABLED } from '@/lib/promo-config'
import { CONSULTATION_RELEASE } from '@/lib/consultation-release'
import { cn } from '@/lib/utils'

interface PromoCalloutProps {
  variant?: 'compact' | 'full'
  className?: string
}

export function PromoCallout({ variant = 'compact', className }: PromoCalloutProps) {
  const { authReady, isAuthenticated } = useAuthStatus()

  if (!PROMO_ENABLED || !PROMO_CONFIG.showCallouts) {
    return null
  }

  const ctaHref = authReady && isAuthenticated ? '/the-consultation' : '/fan-access?premiere=true'
  const ctaLabel = authReady && isAuthenticated ? 'Enter The Consultation' : 'Unlock The Consultation'

  if (variant === 'compact') {
    return (
      <div className={cn('w-full', className)}>
        <div className="glass-card rounded-2xl p-4 md:p-6">
          <div className="flex items-center gap-4">
            <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl shadow-md-liquid md:h-24 md:w-24">
              <Image
                src={PROMO_CONFIG.coverImage}
                alt={`${PROMO_CONFIG.title} by ${PROMO_CONFIG.artist}`}
                fill
                className="object-cover"
                sizes="96px"
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-gold/20 bg-gold/15 px-2 py-0.5">
                <Crown className="h-3 w-3 text-gold" />
                <span className="text-[10px] font-medium uppercase tracking-wider text-gold">
                  World Premiere
                </span>
              </div>
              <h3 className="truncate font-serif text-lg font-bold text-foreground md:text-xl">
                {CONSULTATION_RELEASE.liveBannerMessage}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {CONSULTATION_RELEASE.liveSubMessage}
              </p>
              <p className="mt-3 text-xs font-medium uppercase tracking-[0.18em] text-gold/80">
                {CONSULTATION_RELEASE.unlockMessage}
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={cn('w-full', className)}>
      <div className="glass-card overflow-hidden rounded-2xl">
        <div className="promo-callout-full flex flex-col md:flex-row">
          <div className="promo-callout-cover relative aspect-square w-full md:w-1/2 md:aspect-auto">
            <Image
              src={PROMO_CONFIG.coverImage}
              alt={`${PROMO_CONFIG.title} by ${PROMO_CONFIG.artist}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent md:hidden" />
          </div>

          <div className="promo-callout-body relative -mt-16 flex flex-1 flex-col justify-center p-6 md:mt-0 md:p-8">
            <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-gold/20 bg-gold/15 px-3 py-1">
              <Crown className="h-3.5 w-3.5 text-gold" />
              <span className="text-xs font-medium uppercase tracking-wider text-gold">
                World Premiere
              </span>
            </div>

            <h3 className="mb-2 text-balance font-serif text-2xl font-bold text-foreground md:text-3xl">
              {CONSULTATION_RELEASE.liveBannerMessage}
            </h3>
            <p className="mb-4 text-lg text-muted-foreground">
              {CONSULTATION_RELEASE.liveSubMessage}
            </p>

            <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="flex items-start gap-3">
                <Lock className="mt-0.5 h-4 w-4 text-gold" />
                <p className="text-sm leading-6 text-foreground/78">
                  {CONSULTATION_RELEASE.siteFirstMessage} {CONSULTATION_RELEASE.unlockMessage}
                </p>
              </div>
            </div>

            <Link
              href={ctaHref}
              className="mt-6 inline-flex w-fit items-center rounded-full border border-gold/25 bg-gold/15 px-5 py-2.5 text-sm font-semibold text-gold transition hover:bg-gold/20"
            >
              {ctaLabel}
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
