'use client'

import Link from 'next/link'
import { ShoppingBag, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SectionHeader } from '@/components/ui/section-header'

export function MerchTeaser() {
  return (
    <section className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          title="Official Merch"
          subtitle="Wear the Vision"
        />
        
        <div className="mt-8 grid gap-4 md:mt-12 md:grid-cols-3">
          {/* Main teaser card */}
          <Link 
            href="/merch"
            className="group relative col-span-full flex min-h-[400px] flex-col items-center justify-center overflow-hidden rounded-2xl bg-secondary md:col-span-2"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <ShoppingBag className="h-32 w-32 text-muted-foreground/10" />
            </div>
            
            <div className="relative z-10 text-center">
              <span className="text-sm font-medium uppercase tracking-wider text-accent">
                Coming Soon
              </span>
              <h3 className="mt-4 font-serif text-4xl font-bold italic md:text-5xl">
                New Collection
              </h3>
              <p className="mx-auto mt-4 max-w-sm text-muted-foreground">
                Premium apparel and accessories designed for the culture.
              </p>
              <Button
                className="mt-8 rounded-full bg-foreground px-8 text-background transition-all group-hover:scale-105 hover:bg-foreground/90"
              >
                Explore
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
            
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          </Link>

          {/* Side cards */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-1 items-center justify-center rounded-2xl bg-secondary/50 p-8">
              <div className="text-center">
                <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                  Limited Drops
                </p>
                <p className="mt-2 font-serif text-xl font-bold italic">
                  Exclusive releases for subscribers
                </p>
              </div>
            </div>
            <div className="flex flex-1 items-center justify-center rounded-2xl bg-secondary/50 p-8">
              <div className="text-center">
                <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                  Quality First
                </p>
                <p className="mt-2 font-serif text-xl font-bold italic">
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
