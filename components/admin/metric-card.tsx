import type { LucideIcon } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { cn } from '@/lib/utils'

type MetricTone = 'accent' | 'emerald' | 'amber' | 'sky' | 'rose'

const metricToneMap: Record<MetricTone, string> = {
  accent: 'from-accent/16 to-transparent text-accent',
  emerald: 'from-emerald-500/16 to-transparent text-emerald-300',
  amber: 'from-amber-500/16 to-transparent text-amber-300',
  sky: 'from-sky-500/16 to-transparent text-sky-300',
  rose: 'from-rose-500/16 to-transparent text-rose-300',
}

export function MetricCard({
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
  tone?: MetricTone
}) {
  return (
    <Card className="overflow-hidden border border-white/10 bg-[linear-gradient(180deg,rgba(13,14,22,0.96),rgba(8,8,14,0.98))] shadow-[0_18px_48px_rgba(0,0,0,0.18)]">
      <div className={cn('h-1 bg-gradient-to-r', metricToneMap[tone])} />
      <CardHeader className="flex flex-row items-start justify-between gap-4 pb-3">
        <div className="space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">{label}</p>
          <p className="text-3xl font-semibold tracking-[-0.04em] text-foreground">{value}</p>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-foreground">
          <Icon className="h-5 w-5" />
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-6 text-muted-foreground">{detail}</p>
      </CardContent>
    </Card>
  )
}
