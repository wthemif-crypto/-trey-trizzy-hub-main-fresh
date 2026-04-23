'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { X, Crown, Lock } from 'lucide-react'
import Image from 'next/image'
import { PROMO_CONFIG, PROMO_ENABLED } from '@/lib/promo-config'
import { CONSULTATION_RELEASE } from '@/lib/consultation-release'
import { cn } from '@/lib/utils'
import { shouldHideAppShell } from '@/lib/shell-visibility'
import { useAuthStatus } from '@/hooks/use-auth-status'

export function PromoModal() {
  const pathname = usePathname()
  const { authReady, isAuthenticated } = useAuthStatus()
  const [isVisible, setIsVisible] = useState(false)
  const [shouldRender, setShouldRender] = useState(false)

  useEffect(() => {
    const dismissed = localStorage.getItem(`${PROMO_CONFIG.dismissKey}-modal`)
    if (dismissed) {
      return
    }

    const timer = setTimeout(() => {
      setShouldRender(true)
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

  if (!PROMO_ENABLED || !PROMO_CONFIG.showModal || !shouldRender || shouldHideAppShell(pathname)) {
    return null
  }

  const primaryHref = authReady && isAuthenticated ? '/the-consultation' : '/fan-access?premiere=true'
  const primaryLabel = authReady && isAuthenticated ? 'Enter The Consultation' : 'Unlock The Consultation'

  return (
    <div
      className={cn(
        'promo-modal-shell fixed inset-0 z-[100] flex items-center justify-center transition-all duration-400',
        isVisible ? 'opacity-100' : 'pointer-events-none opacity-0'
      )}
      onClick={handleBackdropClick}
    >
      <div className="absolute inset-0 bg-background/82 backdrop-blur-md" />

      <div
        className={cn(
          'promo-modal-card relative w-full max-w-md transform transition-all duration-400 ease-out',
          isVisible ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-4 scale-95 opacity-0'
        )}
      >
        <div className="glass-strong overflow-hidden rounded-2xl shadow-xl-liquid">
          <button
            onClick={handleDismiss}
            className="absolute right-3 top-3 z-10 rounded-full bg-background/60 p-2 backdrop-blur-sm transition-colors hover:bg-background/80"
            aria-label="Close"
          >
            <X className="h-5 w-5 text-foreground" />
          </button>

          <div className="relative aspect-square w-full">
            <Image
              src={PROMO_CONFIG.coverImage}
              alt={`${PROMO_CONFIG.title} by ${PROMO_CONFIG.artist}`}
              fill
              className="object-cover"
              sizes="(max-width: 448px) 100vw, 448px"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/15 to-transparent" />
          </div>

          <div className="relative -mt-28 px-6 pb-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/18 px-3 py-1">
              <Crown className="h-3.5 w-3.5 text-gold" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                World Premiere
              </span>
            </div>

            <h2 className="mt-4 text-3xl font-serif font-bold text-foreground text-balance">
              {CONSULTATION_RELEASE.liveBannerMessage}
            </h2>
            <p className="mt-3 text-sm leading-6 text-foreground/78">
              The official Trey Trizzy birthday release is live now on TreyTrizzy.com. {CONSULTATION_RELEASE.liveSubMessage}. {CONSULTATION_RELEASE.unlockMessage}
            </p>

            <div className="mt-5 rounded-2xl border border-white/10 bg-black/25 p-4">
              <div className="flex items-start gap-3">
                <Lock className="mt-0.5 h-4 w-4 text-gold" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Premiere access rule</p>
                  <p className="mt-1 text-sm leading-6 text-foreground/72">
                    {CONSULTATION_RELEASE.siteFirstMessage} {CONSULTATION_RELEASE.streamingLaterMessage}
                  </p>
                </div>
              </div>
            </div>

            <Link
              href={primaryHref}
              className="mt-6 flex w-full items-center justify-center rounded-xl bg-gold px-6 py-3 font-semibold text-background transition-colors hover:bg-gold-muted"
            >
              {primaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
