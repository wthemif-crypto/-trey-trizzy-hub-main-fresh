'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { ArrowRight, Sparkles, X } from 'lucide-react'
import { cn } from '@/lib/utils'

type FanHubEntryOverlayProps = {
  displayName: string
  firstMoveLabel: string
  vibeToneClass: string
}

export function FanHubEntryOverlay({
  displayName,
  firstMoveLabel,
  vibeToneClass,
}: FanHubEntryOverlayProps) {
  const searchParams = useSearchParams()
  const [isVisible, setIsVisible] = useState(false)
  const [isDismissing, setIsDismissing] = useState(false)

  useEffect(() => {
    if (searchParams.get('entry') !== 'onboarding') {
      return
    }

    setIsVisible(true)
    const nextUrl = new URL(window.location.href)
    nextUrl.searchParams.delete('entry')
    window.history.replaceState({}, '', nextUrl.toString())

    const timer = window.setTimeout(() => {
      setIsDismissing(true)
      window.setTimeout(() => setIsVisible(false), 500)
    }, 3800)

    return () => {
      window.clearTimeout(timer)
    }
  }, [searchParams])

  if (!isVisible) {
    return null
  }

  const firstName = displayName.split(/\s+/)[0] || 'You'

  return (
    <div
      className={cn(
        'fixed inset-0 z-40 flex items-center justify-center bg-black/55 px-6 backdrop-blur-xl transition-all duration-500',
        isDismissing ? 'opacity-0' : 'opacity-100',
      )}
      onClick={() => {
        setIsDismissing(true)
        window.setTimeout(() => setIsVisible(false), 500)
      }}
    >
      <div
        className={cn(
          'w-full max-w-2xl rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(16,17,24,0.98),rgba(10,10,16,0.98))] p-8 text-center shadow-[0_28px_100px_rgba(0,0,0,0.4)] transition-all duration-500',
          vibeToneClass,
          isDismissing ? 'scale-95 opacity-0' : 'scale-100 opacity-100 animate-in fade-in zoom-in-95 duration-700',
        )}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => {
              setIsDismissing(true)
              window.setTimeout(() => setIsVisible(false), 500)
            }}
            className="rounded-full border border-white/10 bg-white/[0.04] p-2 text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Close welcome overlay"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent/12">
          <Sparkles className="h-6 w-6 text-accent" />
        </div>

        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.26em] text-accent/80">
          You&apos;re in
        </p>
        <h2 className="mt-3 font-serif text-4xl font-bold italic leading-tight text-foreground md:text-5xl">
          {firstName}, your lane is live.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted-foreground/82">
          This is your space now. The artist world just shifted from public view into a more personal Trey Trizzy experience built around how you chose to move through it.
        </p>

        <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent/90">
          <ArrowRight className="h-3.5 w-3.5" />
          First move: {firstMoveLabel}
        </div>
      </div>
    </div>
  )
}
