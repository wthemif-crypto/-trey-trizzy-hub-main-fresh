import { Disc3 } from 'lucide-react'
import { StatusBadge } from '@/components/admin/status-badge'

export function ReleaseCard({
  title,
  date,
  status,
  description,
}: {
  title: string
  date: string
  status: string
  description: string
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
            <Disc3 className="h-6 w-6 text-accent" />
          </div>
          <div>
            <p className="text-lg font-semibold tracking-[-0.02em] text-foreground">{title}</p>
            <p className="text-sm text-muted-foreground">{date}</p>
          </div>
        </div>
        <StatusBadge label={status} tone={status === 'Live' ? 'emerald' : status === 'Scheduled' ? 'amber' : 'slate'} />
      </div>
      <p className="mt-4 text-sm leading-6 text-muted-foreground">{description}</p>
    </div>
  )
}
