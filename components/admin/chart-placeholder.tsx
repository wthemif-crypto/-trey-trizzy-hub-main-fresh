import { SectionCard } from '@/components/admin/section-card'
import { cn } from '@/lib/utils'

export function ChartPlaceholder({
  eyebrow,
  title,
  description,
  labels,
  footer,
  className,
}: {
  eyebrow: string
  title: string
  description: string
  labels: string[]
  footer?: string
  className?: string
}) {
  return (
    <SectionCard eyebrow={eyebrow} title={title} description={description} className={className} tone="sky">
      <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
        <div className="flex h-48 items-end gap-3">
          {labels.map((label, index) => (
            <div key={label} className="flex flex-1 flex-col items-center gap-3">
              <div
                className={cn(
                  'w-full rounded-t-2xl bg-gradient-to-t from-accent/50 to-accent/18',
                  index % 3 === 1 && 'from-sky-500/45 to-sky-500/18',
                  index % 3 === 2 && 'from-emerald-500/40 to-emerald-500/16',
                )}
                style={{ height: `${48 + ((index * 17) % 92)}px` }}
              />
              <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>
        {footer ? <p className="mt-4 text-sm text-muted-foreground">{footer}</p> : null}
      </div>
    </SectionCard>
  )
}
