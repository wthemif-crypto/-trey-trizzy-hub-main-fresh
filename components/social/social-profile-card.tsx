'use client'

import { ArrowUpRight } from 'lucide-react'
import { PlatformLogo, getPlatformLabel } from '@/components/ui/platform-logo'
import { cn } from '@/lib/utils'
import { getSocialHandle } from '@/lib/official-links'

interface SocialProfileCardProps {
  platform: string
  href?: string
  label?: string
  className?: string
}

export function SocialProfileCard({
  platform,
  href,
  label,
  className,
}: SocialProfileCardProps) {
  const title = label ?? getPlatformLabel(platform)
  const handle = getSocialHandle(platform, href)

  const content = (
    <>
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/6">
        <PlatformLogo platform={platform} brand className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-foreground">{title}</p>
        <p className="truncate text-sm text-muted-foreground/80">{handle}</p>
      </div>
      <ArrowUpRight className="h-4 w-4 shrink-0 text-foreground/65 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </>
  )

  const sharedClassName =
    'group flex min-h-20 items-center gap-4 rounded-[1.5rem] border border-white/10 bg-white/5 px-4 py-4 transition duration-200'

  if (!href) {
    return (
      <div className={cn(sharedClassName, 'opacity-80', className)}>
        {content}
      </div>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        sharedClassName,
        'hover:-translate-y-0.5 hover:border-accent/20 hover:bg-white/7',
        className
      )}
    >
      {content}
    </a>
  )
}
