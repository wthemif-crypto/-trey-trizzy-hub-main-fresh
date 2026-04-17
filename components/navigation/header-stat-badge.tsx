import { cn } from '@/lib/utils'

const primaryStat = '200+ Monthly Spotify Listeners'
const secondaryStat = '25k+ Apple Music Streams'

interface HeaderStatBadgeProps {
  compact?: boolean
  className?: string
}

export function HeaderStatBadge({
  compact = false,
  className,
}: HeaderStatBadgeProps) {
  return (
    <div
      className={cn(
        'grid rounded-2xl border border-white/10 bg-background/70 px-3 py-1.5 text-left shadow-sm shadow-black/10',
        compact ? 'w-[132px] gap-0 px-1.5 py-1' : 'w-[220px] gap-1',
        className
      )}
    >
      <span
        className={cn(
          'font-semibold uppercase text-muted-foreground',
          compact ? 'text-[5px] tracking-[0.06em] leading-tight' : 'text-[0.56rem] tracking-[0.14em]'
        )}
      >
        {primaryStat}
      </span>
      <span
        className={cn(
          'font-semibold uppercase text-muted-foreground',
          compact ? 'text-[5px] tracking-[0.06em] leading-tight' : 'text-[0.56rem] tracking-[0.14em]'
        )}
      >
        {secondaryStat}
      </span>
    </div>
  )
}
