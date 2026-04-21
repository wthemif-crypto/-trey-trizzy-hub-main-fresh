import { Lock } from 'lucide-react'
import { StatusBadge } from '@/components/admin/status-badge'

export function LockedFieldCard({
  label,
  value,
  reason,
}: {
  label: string
  value: string
  reason: string
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
            <Lock className="h-4 w-4 text-muted-foreground" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">{label}</p>
            <p className="mt-1 text-sm text-muted-foreground">{value}</p>
          </div>
        </div>
        <StatusBadge label="Locked" tone="slate" />
      </div>
      <p className="mt-4 text-sm leading-6 text-muted-foreground">{reason}</p>
    </div>
  )
}
