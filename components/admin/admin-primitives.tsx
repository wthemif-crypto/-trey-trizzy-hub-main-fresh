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
    <div className="flex flex-col gap-3.5 lg:flex-row lg:items-end lg:justify-between">
      <div className="space-y-2.5">
        {eyebrow ? (
          <div className="inline-flex w-fit items-center rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent sm:text-[11px] sm:tracking-[0.24em]">
            {eyebrow}
          </div>
        ) : null}
        <div className="space-y-1.5">
          <h2 className="text-[1.75rem] font-semibold tracking-[-0.04em] text-foreground sm:text-3xl">{title}</h2>
          <p className="max-w-3xl text-sm leading-6 text-muted-foreground">{description}</p>
        </div>
      </div>
      {actions ? <div className="flex flex-wrap gap-2.5">{actions}</div> : null}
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
      <CardHeader className="flex flex-col items-start justify-between gap-2 pb-2.5 sm:flex-row sm:gap-4">
        <div className="space-y-0.5">
          <CardDescription className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
            {label}
          </CardDescription>
          <CardTitle className="text-[1.85rem] font-semibold tracking-[-0.05em] sm:text-3xl">{value}</CardTitle>
        </div>
        <div className={cn('flex h-10 w-10 items-center justify-center rounded-2xl border border-white/8 sm:h-11 sm:w-11', style.icon)}>
          <Icon className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
        </div>
      </CardHeader>
      <CardContent className="px-0">
        <p className="text-sm leading-5 text-muted-foreground">{detail}</p>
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
    <Card className={cn('min-w-0 overflow-hidden border shadow-[0_16px_44px_rgba(0,0,0,0.18)]', style.shell, className)}>
      <CardHeader className="space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 space-y-2">
            {eyebrow ? (
              <div className={cn('inline-flex w-fit items-center rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] sm:text-[11px] sm:tracking-[0.22em]', style.badge)}>
                {eyebrow}
              </div>
            ) : null}
            <div className="space-y-1.5">
              <CardTitle className="text-lg tracking-[-0.03em] sm:text-xl">{title}</CardTitle>
              <CardDescription className="max-w-2xl text-sm leading-5 text-muted-foreground sm:leading-6">
                {description}
              </CardDescription>
            </div>
          </div>
          {Icon ? (
            <div className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/8 sm:h-12 sm:w-12', style.icon)}>
              <Icon className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
            </div>
          ) : null}
        </div>
      </CardHeader>
      <CardContent className="space-y-5 px-0">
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
    <div className="space-y-2">
      {items.map((item) => {
        const content = (
          <div className="flex flex-col items-start gap-1.5 rounded-2xl border border-white/6 bg-background/55 px-3.5 py-3 transition-colors hover:border-accent/20 hover:bg-background/75 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:py-2.5">
            <span className="min-w-0 text-sm font-medium text-foreground">{item.label}</span>
            <span className="w-full min-w-0 text-left text-sm leading-5 text-muted-foreground sm:w-auto sm:max-w-[60%] sm:text-right sm:truncate">
              {item.value}
            </span>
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
