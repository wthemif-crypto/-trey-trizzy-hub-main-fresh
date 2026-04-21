import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SectionHeader } from '@/components/ui/section-header'
import { cn } from '@/lib/utils'
import { BandlabCampaignVideo } from '@/components/partnerships/bandlab-campaign-video'

const supportingPoints = [
  'Original short-form branded content',
  'Platform-led creative integration',
  'Social rollout support',
  'Audience-facing brand storytelling',
]

interface FeaturedPartnershipProps {
  inquiryHref?: string
  className?: string
}

export function FeaturedPartnership({
  inquiryHref = '/partnerships#inquiry',
  className,
}: FeaturedPartnershipProps) {
  return (
    <section id="featured" className={cn('px-6 py-20 md:py-28', className)}>
      <div className="mx-auto max-w-7xl">
        <SectionHeader title="Featured Partnership" subtitle="Proof of Work" />

        <div className="mt-12 overflow-hidden rounded-[32px] border border-white/10 bg-[linear-gradient(135deg,rgba(16,16,16,0.96),rgba(28,28,28,0.88))] shadow-[0_30px_90px_rgba(0,0,0,0.35)] ring-1 ring-white/5">
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,420px)] lg:items-center lg:gap-10 lg:p-10">
            <div className="order-2 lg:order-1">
              <div className="mb-4">
                <span className="inline-block rounded-full border border-accent/30 bg-accent/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent/90">
                  Featured Campaign
                </span>
              </div>

              <h3 className="font-serif text-3xl font-bold italic leading-tight text-balance sm:text-4xl md:text-5xl">
                BandLab x Trey Trizzy
              </h3>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground/90 sm:text-lg">
                Trey Trizzy partnered with BandLab to create original branded content built around music,
                creativity, and platform storytelling.
              </p>

              <ul className="mt-6 grid gap-3 text-sm text-muted-foreground/80 sm:grid-cols-2">
                {supportingPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent/60" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/partnerships/bandlab">
                  <Button className="w-full sm:w-auto">
                    View Campaign
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href={inquiryHref}>
                  <Button variant="outline" className="w-full sm:w-auto">
                    Send Inquiry
                  </Button>
                </Link>
              </div>
            </div>

            <BandlabCampaignVideo className="order-1 lg:order-2 lg:justify-self-end" />
          </div>
        </div>
      </div>
    </section>
  )
}
