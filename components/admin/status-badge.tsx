import { cn } from '@/lib/utils'

type StatusTone = 'accent' | 'emerald' | 'amber' | 'sky' | 'rose' | 'slate'

const toneMap: Record<StatusTone, string> = {
  accent: 'border-accent/25 bg-accent/10 text-accent',
  emerald: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300',
  amber: 'border-amber-500/25 bg-amber-500/10 text-amber-300',
  sky: 'border-sky-500/25 bg-sky-500/10 text-sky-300',
  rose: 'border-rose-500/25 bg-rose-500/10 text-rose-300',
  slate: 'border-white/10 bg-white/5 text-muted-foreground',
}

export function StatusBadge({
  label,
  tone = 'accent',
  className,
}: {
  label: string
  tone?: StatusTone
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]',
        toneMap[tone],
        className,
      )}
    >
      {label}
    </span>
  )
}
