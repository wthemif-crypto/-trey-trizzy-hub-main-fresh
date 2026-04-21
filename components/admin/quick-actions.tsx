import Link from 'next/link'
import type { LucideIcon } from 'lucide-react'
import { ArrowUpRight } from 'lucide-react'

export function QuickActions({
  actions,
}: {
  actions: Array<{
    label: string
    description: string
    href: string
    icon: LucideIcon
  }>
}) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {actions.map((action) => {
        const Icon = action.icon

        return (
          <Link
            key={action.label}
            href={action.href}
            className="group rounded-3xl border border-white/10 bg-[linear-gradient(180deg,rgba(15,16,24,0.96),rgba(9,10,16,0.98))] p-5 shadow-[0_16px_44px_rgba(0,0,0,0.18)] transition-all hover:border-accent/22 hover:bg-[linear-gradient(180deg,rgba(20,21,31,0.98),rgba(10,11,17,1))]"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-accent/20 bg-accent/10 text-accent">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-base font-semibold text-foreground">{action.label}</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{action.description}</p>
                </div>
              </div>
              <ArrowUpRight className="mt-1 h-4 w-4 text-muted-foreground transition-colors group-hover:text-accent" />
            </div>
          </Link>
        )
      })}
    </div>
  )
}
