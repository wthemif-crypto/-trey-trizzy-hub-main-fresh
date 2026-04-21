import type { ReactNode } from 'react'
import { Eye } from 'lucide-react'
import { StatusBadge } from '@/components/admin/status-badge'

export function LivePreviewCard({
  title,
  description,
  status,
  children,
}: {
  title: string
  description: string
  status: string
  children: ReactNode
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-[linear-gradient(180deg,rgba(17,18,28,0.98),rgba(9,10,16,0.98))] p-5 shadow-[0_18px_48px_rgba(0,0,0,0.2)]">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
            <Eye className="h-5 w-5 text-accent" />
          </div>
          <div>
            <p className="text-lg font-semibold tracking-[-0.02em] text-foreground">{title}</p>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p>
          </div>
        </div>
        <StatusBadge label={status} tone={status === 'Live' ? 'emerald' : 'amber'} />
      </div>
      <div className="mt-5">{children}</div>
    </div>
  )
}
