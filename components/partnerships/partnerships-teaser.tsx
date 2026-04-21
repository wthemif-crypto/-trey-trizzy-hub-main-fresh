'use client'

import Link from 'next/link'
import { ArrowRight, Music, Zap, Users, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

const capabilities = [
  { icon: Music, label: 'Music Integration' },
  { icon: Sparkles, label: 'Creative Direction' },
  { icon: Users, label: 'Brand Campaigns' },
  { icon: Zap, label: 'Platform Features' },
]

export function PartnershipTeaser() {
  return (
    <section className="px-6 py-20 md:py-28 border-t border-border/30">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:gap-16 lg:grid-cols-2 lg:items-center">
          {/* Left: Copy */}
          <div>
            <div className="mb-6">
              <h2 className="font-serif text-4xl font-bold italic leading-tight sm:text-5xl md:text-6xl text-balance">
                Paid <br className="hidden sm:block" /> Partnerships
              </h2>
            </div>

            <p className="text-lg leading-relaxed text-muted-foreground/90 max-w-lg">
              Trey Trizzy collaborates with brands, platforms, and campaigns to create music-driven content with visual impact and real audience connection.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href="/partnerships">
                <Button size="lg" className="w-full sm:w-auto">
                  Work With Trey
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/partnerships#featured">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  View Campaign
                </Button>
              </Link>
            </div>
          </div>

          {/* Right: Capability Grid */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {capabilities.map((cap, idx) => {
              const Icon = cap.icon
              return (
                <div
                  key={idx}
                  className="group rounded-xl border border-border/30 bg-secondary/20 p-6 backdrop-blur-sm transition-all duration-300 hover:border-accent/50 hover:bg-secondary/40"
                >
                  <Icon className="mb-3 h-6 w-6 text-accent/70 transition-colors group-hover:text-accent" />
                  <p className="text-sm font-semibold text-foreground/90">{cap.label}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
