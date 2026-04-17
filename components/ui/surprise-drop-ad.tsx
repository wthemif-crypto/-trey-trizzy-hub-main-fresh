'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { leaveMeBeExclusiveRelease } from '@/lib/fan-exclusives'
import { cn } from '@/lib/utils'

function getMessage(isSignedIn: boolean) {
  if (isSignedIn) {
    return {
      eyebrow: 'Exclusive Track',
      title: 'Download Leave Me Be now.',
      copy: 'This track is only available to Fan Access members. Grab your free download.',
      primaryLabel: 'Go to Downloads',
      primaryHref: '/fan-hub/vault',
      secondaryLabel: 'Download Now',
      secondaryHref: '/fan-hub/vault/leave-me-be',
    }
  }

  return {
    eyebrow: 'Exclusive Track',
    title: 'Get a free download of Leave Me Be.',
    copy: 'Join Fan Access (free) to download this exclusive track.',
    primaryLabel: 'Join Free',
    primaryHref: '/fan-access',
    secondaryLabel: 'Sign in',
    secondaryHref: '/auth/login',
  }
}

type SurpriseDropAdProps = {
  className?: string
  actionHref?: string
  loginHref?: string
  tone?: 'default' | 'supporting'
}

export function SurpriseDropAd({
  className,
  actionHref = '/fan-access',
  loginHref = '/auth/login',
  tone = 'default',
}: SurpriseDropAdProps) {
  const [isSignedIn, setIsSignedIn] = useState(false)

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const response = await fetch('/api/user/me', { cache: 'no-store' })
        if (!response.ok) {
          setIsSignedIn(false)
          return
        }

        const data = await response.json()
        setIsSignedIn(Boolean(data?.user))
      } catch {
        setIsSignedIn(false)
      }
    }

    fetchStatus()
  }, [])

  const message = getMessage(isSignedIn)
  const isSupporting = tone === 'supporting'

  return (
    <div
      className={cn(
        isSupporting
          ? 'rounded-[2rem] border border-white/10 bg-gradient-to-br from-secondary/40 via-background/70 to-background p-6 shadow-lg shadow-black/10'
          : 'rounded-[2rem] border border-accent/20 bg-gradient-to-br from-accent/10 via-background/60 to-background p-6 shadow-xl-dark',
        className,
      )}
    >
      <div className="grid gap-8 lg:grid-cols-[280px_1fr] items-center">
        <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-background/10 p-3 shadow-xl-dark">
          <Image
            src={leaveMeBeExclusiveRelease.coverArtUrl}
            alt={`${leaveMeBeExclusiveRelease.title} cover art`}
            width={280}
            height={280}
            className="h-full w-full rounded-[1.5rem] object-cover"
          />
        </div>

        <div>
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent">
              <Sparkles className="h-5 w-5" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-accent/80">
              {message.eyebrow}
            </span>
          </div>

          <h2 className="mt-6 font-serif text-3xl font-bold italic leading-tight text-foreground sm:text-4xl">
            {message.title}
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground/80">
            {message.copy}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className={cn(
                'h-14 rounded-full px-8 text-base font-semibold transition-all duration-300 active:scale-[0.98]',
                isSupporting
                  ? 'bg-foreground/95 text-background hover:bg-foreground'
                  : 'bg-foreground text-background hover:scale-[1.02] hover:shadow-lg-dark',
              )}
            >
              <Link href={message.primaryHref}>{message.primaryLabel}</Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className={cn(
                'h-14 rounded-full px-8 text-base font-semibold transition-all duration-300',
                isSupporting
                  ? 'border-white/15 bg-white/5 hover:bg-white/10'
                  : 'border-accent/35 bg-accent/5 hover:bg-accent/10 hover:shadow-md-dark',
              )}
            >
              <Link href={isSignedIn ? message.secondaryHref : loginHref}>
                {message.secondaryLabel}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
