import { User2 } from 'lucide-react'
import { StatusBadge } from '@/components/admin/status-badge'

export function ProfileCard({
  name,
  handle,
  title,
  bio,
  status,
}: {
  name: string
  handle: string
  title: string
  bio: string
  status: string
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
            <User2 className="h-5 w-5 text-accent" />
          </div>
          <div>
            <p className="text-base font-semibold text-foreground">{name}</p>
            <p className="text-sm text-muted-foreground">{handle}</p>
          </div>
        </div>
        <StatusBadge label={status} tone={status === 'Featured' ? 'accent' : 'slate'} />
      </div>
      <div className="mt-4 space-y-2">
        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{title}</p>
        <p className="text-sm leading-6 text-muted-foreground">{bio}</p>
      </div>
    </div>
  )
}
