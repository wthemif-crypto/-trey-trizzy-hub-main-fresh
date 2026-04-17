import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface SectionHeaderProps {
  title: string
  subtitle?: string
  action?: {
    label: string
    href: string
  }
}

export function SectionHeader({ title, subtitle, action }: SectionHeaderProps) {
  return (
    <div className="section-header flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
      <div className="flex-1">
        {subtitle && (
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent/90 glow-text">
            {subtitle}
          </p>
        )}
        <h2 className="section-header-title font-serif text-4xl font-bold italic leading-tight text-balance sm:text-5xl md:text-6xl">
          {title}
        </h2>
      </div>
      {action && (
        <Link
          href={action.href}
          className="section-header-action group inline-flex items-center gap-2.5 rounded-full border border-accent/30 bg-accent/8 px-5 py-3 text-xs font-semibold uppercase tracking-widest text-accent transition-all duration-300 hover:bg-accent/15 hover:border-accent/50 hover:scale-105 active:scale-95 hover:shadow-md-dark whitespace-nowrap"
        >
          {action.label}
          <ArrowRight className="h-3.5 w-3.5 transition-all group-hover:translate-x-1 group-hover:scale-125" />
        </Link>
      )}
    </div>
  )
}
