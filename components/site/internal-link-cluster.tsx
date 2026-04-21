import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

type InternalLinkClusterItem = {
  eyebrow: string
  title: string
  description: string
  href: string
}

interface InternalLinkClusterProps {
  eyebrow?: string
  title: string
  description: string
  items: InternalLinkClusterItem[]
  className?: string
}

export function InternalLinkCluster({
  eyebrow = 'Keep Moving',
  title,
  description,
  items,
  className = '',
}: InternalLinkClusterProps) {
  return (
    <section className={`px-6 py-14 md:py-18 ${className}`.trim()}>
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 bg-secondary/30 p-8 shadow-xl shadow-black/10 md:p-10">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-accent/90">
            {eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-4xl font-bold italic text-balance md:text-5xl">
            {title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground/85">
            {description}
          </p>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {items.map((item) => (
            <Link
              key={item.href + item.title}
              href={item.href}
              className="group rounded-[1.5rem] border border-white/10 bg-background/80 p-5 transition-all duration-300 hover:border-accent/40 hover:bg-accent/5"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                {item.eyebrow}
              </p>
              <h3 className="mt-3 text-xl font-semibold text-foreground transition-colors group-hover:text-accent">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground/80">
                {item.description}
              </p>
              <div className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Explore
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
