'use client'

import { useEffect, useState } from 'react'
import { Check, X } from 'lucide-react'

type PersonalizedWelcomeProps = {
  displayName: string
  onboardingVibe: string
  onboardingPriority: string
  onboardingConnection: string
}

export function PersonalizedWelcome({
  displayName,
  onboardingVibe,
  onboardingPriority,
  onboardingConnection,
}: PersonalizedWelcomeProps) {
  const [isVisible, setIsVisible] = useState(true)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    setHasAnimated(true)
  }, [])

  if (!isVisible || !displayName) return null

  const firstName = displayName.split(/\s+/)[0] || 'You'

  return (
    <div
      className={`
        fixed bottom-6 right-6 z-40 max-w-sm rounded-[1.5rem] border border-accent/30
        bg-gradient-to-br from-accent/20 via-background/95 to-background/90
        backdrop-blur-md shadow-xl-dark transition-all duration-700 overflow-hidden
        ${hasAnimated ? 'animate-in fade-in slide-in-from-bottom-4' : 'opacity-0'}
      `}
    >
      <div className="p-5 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent/80">
              Your lane is ready
            </p>
            <p className="mt-2 text-sm leading-6 text-foreground/90">
              Welcome to your personalized Trey Trizzy experience, {firstName}. Your choices shape everything you see from here.
            </p>
          </div>
          <button
            onClick={() => setIsVisible(false)}
            className="flex-shrink-0 mt-0.5 text-muted-foreground/50 hover:text-foreground/70 transition-colors"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-2 pt-2 border-t border-white/5">
          {[
            { label: 'Your vibe', value: onboardingVibe?.replace(/-/g, ' ') },
            { label: 'Your priority', value: onboardingPriority },
            { label: 'Your connection', value: onboardingConnection },
          ].map(
            (item) =>
              item.value && (
                <div
                  key={item.label}
                  className="flex items-center gap-2 text-xs"
                >
                  <Check className="h-3 w-3 text-accent flex-shrink-0" />
                  <span className="text-muted-foreground/70">{item.label}:</span>
                  <span className="text-foreground/80 font-semibold">{item.value}</span>
                </div>
              ),
          )}
        </div>
      </div>
    </div>
  )
}
