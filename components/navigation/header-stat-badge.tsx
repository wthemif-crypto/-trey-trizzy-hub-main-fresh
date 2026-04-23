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
        'grid rounded-[1.15rem] border border-white/10 bg-background/70 text-left shadow-sm shadow-black/10',
        compact ? 'w-full min-w-[9.75rem] gap-0.5 px-2.75 py-2.25' : 'w-[220px] gap-1 px-3 py-1.5',
        className
      )}
    >
      <span
        className={cn(
          'font-semibold uppercase text-muted-foreground',
          compact ? 'text-[0.49rem] leading-[1.22] tracking-[0.13em]' : 'text-[0.56rem] tracking-[0.14em]'
        )}
      >
        {primaryStat}
      </span>
      <span
        className={cn(
          'font-semibold uppercase text-muted-foreground',
          compact ? 'text-[0.49rem] leading-[1.22] tracking-[0.13em]' : 'text-[0.56rem] tracking-[0.14em]'
        )}
      >
        {secondaryStat}
      </span>
    </div>
  )
}
