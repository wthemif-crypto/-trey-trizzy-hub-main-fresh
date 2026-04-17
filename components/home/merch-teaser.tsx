import Link from 'next/link'
import { ShoppingBag, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SectionHeader } from '@/components/ui/section-header'

export function MerchTeaser() {
  return (
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          title="Official Merch"
          subtitle="Wear the Vision"
          action={{
            label: 'Explore Merch',
            href: '/merch'
          }}
        />
        
        <div className="merch-teaser-grid mt-12 grid gap-4 md:grid-cols-3">
          {/* Main teaser card */}
          <Link 
            href="/merch"
            className="merch-teaser-main-card group relative col-span-full flex min-h-[420px] flex-col items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-secondary/60 to-secondary/30 md:col-span-2 shadow-xl-dark ring-1 ring-border/20 transition-all duration-300 hover:ring-accent/30"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <ShoppingBag className="h-32 w-32 text-muted-foreground/8 transition-all duration-300 group-hover:scale-110" />
            </div>
            
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-transparent to-accent/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            
            <div className="relative z-10 text-center">
              <span className="inline-block rounded-full bg-accent/15 border border-accent/30 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent/90 glow-text">
                Next Drop
              </span>
              <h3 className="mt-6 font-serif text-5xl font-bold italic leading-tight text-balance md:text-6xl">
                New Collection
              </h3>
              <p className="mx-auto mt-5 max-w-sm text-lg leading-relaxed text-muted-foreground/80">
                Premium apparel and accessories designed for the culture.
              </p>
              <Button
                className="group mt-8 rounded-full bg-foreground px-8 py-3 text-background font-semibold transition-all duration-300 hover:shadow-lg-dark hover:scale-105 active:scale-95"
              >
                Explore Merch
                <ArrowRight className="ml-2 h-5 w-5 transition-all group-hover:translate-x-1 group-hover:scale-110" />
              </Button>
            </div>
          </Link>

          {/* Side cards */}
          <div className="flex flex-col gap-4">
            <div className="group flex flex-1 items-center justify-center rounded-2xl bg-gradient-to-br from-secondary/50 to-secondary/20 p-8 transition-all duration-300 hover:from-secondary/70 hover:to-secondary/30 hover:shadow-md-dark ring-1 ring-border/10">
              <div className="text-center">
                <p className="text-xs font-semibold uppercase tracking-widest text-accent/80">
                  Limited Drops
                </p>
                <p className="mt-3 font-serif text-lg font-bold italic">
                  Exclusive releases for subscribers
                </p>
              </div>
            </div>
            <div className="group flex flex-1 items-center justify-center rounded-2xl bg-gradient-to-br from-secondary/50 to-secondary/20 p-8 transition-all duration-300 hover:from-secondary/70 hover:to-secondary/30 hover:shadow-md-dark ring-1 ring-border/10">
              <div className="text-center">
                <p className="text-xs font-semibold uppercase tracking-widest text-accent/80">
                  Quality First
                </p>
                <p className="mt-3 font-serif text-lg font-bold italic">
                  Premium materials, crafted with care
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
