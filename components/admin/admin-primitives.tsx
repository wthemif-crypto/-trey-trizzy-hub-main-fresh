import type { ReactNode } from 'react'
import Link from 'next/link'
import type { LucideIcon } from 'lucide-react'
import { ArrowRight } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

type Tone = 'accent' | 'emerald' | 'amber' | 'sky' | 'rose'

const toneStyles: Record<Tone, { shell: string; icon: string; badge: string }> = {
  accent: {
    shell: 'border-accent/25 bg-gradient-to-br from-accent/12 via-card to-card',
    icon: 'bg-accent/15 text-accent',
    badge: 'border-accent/25 bg-accent/10 text-accent',
  },
  emerald: {
    shell: 'border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 via-card to-card',
    icon: 'bg-emerald-500/15 text-emerald-400',
    badge: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300',
  },
  amber: {
    shell: 'border-amber-500/20 bg-gradient-to-br from-amber-500/10 via-card to-card',
    icon: 'bg-amber-500/15 text-amber-300',
    badge: 'border-amber-500/25 bg-amber-500/10 text-amber-300',
  },
  sky: {
    shell: 'border-sky-500/20 bg-gradient-to-br from-sky-500/10 via-card to-card',
    icon: 'bg-sky-500/15 text-sky-300',
    badge: 'border-sky-500/25 bg-sky-500/10 text-sky-300',
  },
  rose: {
    shell: 'border-rose-500/20 bg-gradient-to-br from-rose-500/10 via-card to-card',
    icon: 'bg-rose-500/15 text-rose-300',
    badge: 'border-rose-500/25 bg-rose-500/10 text-rose-300',
  },
}

export function AdminPageIntro({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string
  title: string
  description: string
  actions?: ReactNode
}) {
  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div className="space-y-3">
        {eyebrow ? (
          <div className="inline-flex w-fit items-center rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-accent">
            {eyebrow}
          </div>
        ) : null}
        <div className="space-y-2">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground">{title}</h2>
          <p className="max-w-3xl text-sm leading-7 text-muted-foreground">{description}</p>
        </div>
      </div>
      {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
    </div>
  )
}

export function AdminMetricCard({
  label,
  value,
  detail,
  icon: Icon,
  tone = 'accent',
}: {
  label: string
  value: string
  detail: string
  icon: LucideIcon
  tone?: Tone
}) {
  const style = toneStyles[tone]

  return (
    <Card className={cn('overflow-hidden border shadow-[0_16px_40px_rgba(0,0,0,0.18)]', style.shell)}>
      <CardHeader className="flex flex-col sm:flex-row items-start justify-between gap-2 sm:gap-4 pb-3">
        <div className="space-y-1">
          <CardDescription className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
            {label}
          </CardDescription>
          <CardTitle className="text-3xl font-semibold tracking-[-0.04em]">{value}</CardTitle>
        </div>
        <div className={cn('flex h-11 w-11 items-center justify-center rounded-2xl border border-white/8', style.icon)}>
          <Icon className="h-5 w-5" />
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-6 text-muted-foreground">{detail}</p>
      </CardContent>
    </Card>
  )
}

export function AdminModuleCard({
  eyebrow,
  title,
  description,
  icon: Icon,
  tone = 'accent',
  href,
  footer,
  children,
  className,
}: {
  eyebrow?: string
  title: string
  description: string
  icon?: LucideIcon
  tone?: Tone
  href?: string
  footer?: ReactNode
  children?: ReactNode
  className?: string
}) {
  const style = toneStyles[tone]

  return (
    <Card className={cn('border shadow-[0_16px_44px_rgba(0,0,0,0.18)]', style.shell, className)}>
      <CardHeader className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-3">
            {eyebrow ? (
              <div className={cn('inline-flex w-fit items-center rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em]', style.badge)}>
                {eyebrow}
              </div>
            ) : null}
            <div className="space-y-2">
              <CardTitle className="text-xl tracking-[-0.03em]">{title}</CardTitle>
              <CardDescription className="max-w-2xl text-sm leading-6 text-muted-foreground">
                {description}
              </CardDescription>
            </div>
          </div>
          {Icon ? (
            <div className={cn('flex h-12 w-12 items-center justify-center rounded-2xl border border-white/8', style.icon)}>
              <Icon className="h-5 w-5" />
            </div>
          ) : null}
        </div>
      </CardHeader>
      <CardContent className="space-y-5">
        {children}
        {href ? (
          <Link
            href={href}
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent/80"
          >
            Open section
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : footer ? (
          footer
        ) : null}
      </CardContent>
    </Card>
  )
}

export function AdminStatusPill({
  label,
  tone = 'accent',
}: {
  label: string
  tone?: Tone
}) {
  const style = toneStyles[tone]

  return (
    <span className={cn('inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em]', style.badge)}>
      {label}
    </span>
  )
}

export function AdminLinkList({
  items,
}: {
  items: Array<{
    label: string
    value: string
    href?: string
  }>
}) {
  return (
    <div className="space-y-3">
      {items.map((item) => {
        const content = (
          <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/6 bg-background/55 px-4 py-3 transition-colors hover:border-accent/20 hover:bg-background/75">
            <span className="text-sm font-medium text-foreground">{item.label}</span>
            <span className="truncate text-sm text-muted-foreground">{item.value}</span>
          </div>
        )

        return item.href ? (
          <Link key={`${item.label}-${item.value}`} href={item.href}>
            {content}
          </Link>
        ) : (
          <div key={`${item.label}-${item.value}`}>{content}</div>
        )
      })}
    </div>
  )
}
