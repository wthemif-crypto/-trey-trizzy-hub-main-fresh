'use client'

import { useEffect, useMemo, useState } from 'react'
import { PROMO_CONFIG } from '@/lib/promo-config'
import { cn } from '@/lib/utils'

interface PromoCountdownProps {
  variant?: 'banner' | 'compact' | 'panel'
  className?: string
}

type CountdownPart = {
  label: string
  value: string
}

function getTimeRemaining(target: number) {
  const delta = Math.max(0, target - Date.now())

  const days = Math.floor(delta / (1000 * 60 * 60 * 24))
  const hours = Math.floor((delta / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((delta / (1000 * 60)) % 60)
  const seconds = Math.floor((delta / 1000) % 60)

  return {
    isComplete: delta <= 0,
    parts: [
      { label: 'D', value: String(days).padStart(2, '0') },
      { label: 'H', value: String(hours).padStart(2, '0') },
      { label: 'M', value: String(minutes).padStart(2, '0') },
      { label: 'S', value: String(seconds).padStart(2, '0') },
    ] satisfies CountdownPart[],
  }
}

export function PromoCountdown({
  variant = 'compact',
  className,
}: PromoCountdownProps) {
  const target = useMemo(
    () => new Date(PROMO_CONFIG.countdownTarget).getTime(),
    [],
  )
  const [countdown, setCountdown] = useState(() => ({
    isComplete: false,
    parts: [
      { label: 'D', value: '00' },
      { label: 'H', value: '00' },
      { label: 'M', value: '00' },
      { label: 'S', value: '00' },
    ] as CountdownPart[],
  }))

  useEffect(() => {
    setCountdown(getTimeRemaining(target))

    const timer = window.setInterval(() => {
      setCountdown(getTimeRemaining(target))
    }, 1000)

    return () => window.clearInterval(timer)
  }, [target])

  if (countdown.isComplete) {
    return (
      <div
        suppressHydrationWarning
        className={cn(
          'inline-flex items-center rounded-full border border-gold/25 bg-gold/12 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold',
          className,
        )}
      >
        Out now
      </div>
    )
  }

  if (variant === 'banner') {
    return (
      <div suppressHydrationWarning className={cn('flex items-center gap-1.5 sm:gap-2', className)}>
        {countdown.parts.map((part) => (
          <div
            key={part.label}
            className="flex min-w-[2.5rem] flex-col items-center rounded-lg border border-background/15 bg-background/12 px-2 py-1 text-background backdrop-blur-sm"
          >
            <span className="text-xs font-semibold leading-none sm:text-sm">
              {part.value}
            </span>
            <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.18em] text-background/70">
              {part.label}
            </span>
          </div>
        ))}
      </div>
    )
  }

  if (variant === 'panel') {
    return (
      <div suppressHydrationWarning className={cn('flex flex-wrap gap-2 sm:gap-3', className)}>
        {countdown.parts.map((part) => (
          <div
            key={part.label}
            className="rounded-2xl border border-gold/20 bg-background/55 px-4 py-3 text-center shadow-md-dark backdrop-blur-sm"
          >
            <div className="text-2xl font-semibold leading-none text-foreground">
              {part.value}
            </div>
            <div className="mt-2 text-[10px] font-medium uppercase tracking-[0.24em] text-gold/80">
              {part.label}
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div suppressHydrationWarning className={cn('flex flex-wrap gap-2', className)}>
      {countdown.parts.map((part) => (
        <div
          key={part.label}
          className="rounded-xl border border-gold/20 bg-gold/8 px-3 py-2 text-center backdrop-blur-sm"
        >
          <div className="text-base font-semibold leading-none text-foreground">
            {part.value}
          </div>
          <div className="mt-1 text-[9px] font-medium uppercase tracking-[0.2em] text-gold/80">
            {part.label}
          </div>
        </div>
      ))}
    </div>
  )
}
