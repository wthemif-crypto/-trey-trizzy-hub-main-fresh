import type { ReactNode } from 'react'
import Link from 'next/link'
import type { LucideIcon } from 'lucide-react'
import { ArrowRight } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { StatusBadge } from '@/components/admin/status-badge'

type SectionTone = 'accent' | 'emerald' | 'amber' | 'sky' | 'rose'

const sectionToneMap: Record<SectionTone, { shell: string; icon: string; badgeTone: 'accent' | 'emerald' | 'amber' | 'sky' | 'rose' }> = {
  accent: {
    shell: 'border-accent/20 bg-[linear-gradient(160deg,rgba(132,92,255,0.16),rgba(13,14,22,0.94)_35%,rgba(11,11,17,0.98))]',
    icon: 'border-accent/20 bg-accent/10 text-accent',
    badgeTone: 'accent',
  },
  emerald: {
    shell: 'border-emerald-500/18 bg-[linear-gradient(160deg,rgba(16,185,129,0.12),rgba(13,14,22,0.94)_35%,rgba(11,11,17,0.98))]',
    icon: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-300',
    badgeTone: 'emerald',
  },
  amber: {
    shell: 'border-amber-500/18 bg-[linear-gradient(160deg,rgba(245,158,11,0.12),rgba(13,14,22,0.94)_35%,rgba(11,11,17,0.98))]',
    icon: 'border-amber-500/20 bg-amber-500/10 text-amber-300',
    badgeTone: 'amber',
  },
  sky: {
    shell: 'border-sky-500/18 bg-[linear-gradient(160deg,rgba(14,165,233,0.12),rgba(13,14,22,0.94)_35%,rgba(11,11,17,0.98))]',
    icon: 'border-sky-500/20 bg-sky-500/10 text-sky-300',
    badgeTone: 'sky',
  },
  rose: {
    shell: 'border-rose-500/18 bg-[linear-gradient(160deg,rgba(244,63,94,0.12),rgba(13,14,22,0.94)_35%,rgba(11,11,17,0.98))]',
    icon: 'border-rose-500/20 bg-rose-500/10 text-rose-300',
    badgeTone: 'rose',
  },
}

export function SectionCard({
  eyebrow,
  title,
  description,
  icon: Icon,
  tone = 'accent',
  href,
  actions,
  className,
  children,
}: {
  eyebrow?: string
  title: string
  description?: string
  icon?: LucideIcon
  tone?: SectionTone
  href?: string
  actions?: ReactNode
  className?: string
  children?: ReactNode
}) {
  const toneStyle = sectionToneMap[tone]

  return (
    <Card className={cn('border shadow-[0_18px_48px_rgba(0,0,0,0.22)]', toneStyle.shell, className)}>
      <CardHeader className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-3">
            {eyebrow ? <StatusBadge label={eyebrow} tone={toneStyle.badgeTone} /> : null}
            <div className="space-y-2">
              <CardTitle className="text-xl tracking-[-0.03em] text-foreground">{title}</CardTitle>
              {description ? (
                <CardDescription className="max-w-3xl text-sm leading-6 text-muted-foreground">
                  {description}
                </CardDescription>
              ) : null}
            </div>
          </div>
          {Icon ? (
            <div className={cn('flex h-12 w-12 items-center justify-center rounded-2xl border', toneStyle.icon)}>
              <Icon className="h-5 w-5" />
            </div>
          ) : null}
        </div>
      </CardHeader>
      <CardContent className="space-y-5">
        {children}
        {actions ? (
          actions
        ) : href ? (
          <Link
            href={href}
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent/80"
          >
            Open current tool
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : null}
      </CardContent>
    </Card>
  )
}
