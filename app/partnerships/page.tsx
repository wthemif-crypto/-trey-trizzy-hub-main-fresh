import { Metadata } from 'next'
import { ArrowRight, Award, Sparkles, Users, Music, Zap } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { SectionHeader } from '@/components/ui/section-header'
import { FeaturedPartnership } from '@/components/partnerships/featured-partnership'
import { PartnershipInquiryForm } from '@/components/partnerships/partnership-inquiry-form'
import { Footer } from '@/components/layout/footer'
import { InternalLinkCluster } from '@/components/site/internal-link-cluster'
import { BreadcrumbJsonLd } from '@/components/seo/breadcrumb-json-ld'

export const metadata: Metadata = {
  title: 'Partnerships | Trey Trizzy',
  description:
    'Partner with Trey Trizzy for music-driven branded content, creative campaigns, and platform collaborations. Premium, selective partnerships for brands aligned with creative vision.',
}

const partnershipTypes = [
  {
    icon: Music,
    title: 'Sponsored Social Content',
    description: 'Music-led content created for brand social channels with authentic audience connection.',
  },
  {
    icon: Zap,
    title: 'Platform Campaigns',
    description: 'Collaborative campaigns built around platforms, features, and creative tools.',
  },
  {
    icon: Users,
    title: 'Brand Integration',
    description: 'Music-driven branded content that feels native to Trey Trizzy&apos;s creative direction.',
  },
  {
    icon: Sparkles,
    title: 'Product Features',
    description: 'Showcase products, apps, or services through creative visual storytelling.',
  },
  {
    icon: Award,
    title: 'Visual Campaigns',
    description: 'High-production visual storytelling that supports brand messaging and audience building.',
  },
  {
    icon: Users,
    title: 'Custom Creative',
    description: 'Bespoke concepts designed around your brand goals and Trey Trizzy&apos;s artistic vision.',
  },
]

const advantages = [
  'Distinctive artist identity and established visual branding',
  'Strong music and storytelling integration capabilities',
  'Proven on-camera presence and production experience',
  'Platform-native content instincts from cross-platform presence',
  'Independent creative direction with brand alignment flexibility',
  'Audience-facing authenticity and artist credibility',
]

export default function PartnershipsPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Partnerships', path: '/partnerships' }]} />

      <section className="border-b border-border/30 px-6 py-20 md:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-block">
            <span className="rounded-full border border-accent/30 bg-accent/20 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-accent/90">
              Professional Partnerships
            </span>
          </div>

          <h1 className="mb-6 font-serif text-5xl font-bold italic leading-tight text-balance sm:text-6xl md:text-7xl">
            Partner With <br /> Trey Trizzy
          </h1>

          <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-muted-foreground/90">
            Music, visuals, audience connection, and campaign-ready creativity built for standout partnerships.
          </p>

          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="#inquiry">
              <Button size="lg">
                Send Inquiry
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/partnerships/bandlab">
              <Button size="lg" variant="outline">
                View Featured Campaign
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-border/30 px-6 py-16 md:py-20">
        <div className="mx-auto max-w-4xl">
          <p className="text-lg leading-relaxed text-muted-foreground/90">
            Trey Trizzy is an independent artist and visual storyteller creating music-led content with a
            strong sense of identity, style, and audience impact. Available for select paid partnerships
            with brands, platforms, campaigns, and events that align with creative direction and deliver
            real value to both parties.
          </p>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground/80">
            Partnerships are approached with professionalism, creative excellence, and a focus on producing
            content that resonates with audiences while clearly representing brand goals.
          </p>
        </div>
      </section>

      <section className="border-b border-border/30 px-6 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <SectionHeader title="Partnership Types" subtitle="Creative Collaborations" />
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {partnershipTypes.map((type, idx) => {
              const Icon = type.icon
              return (
                <div
                  key={idx}
                  className="group rounded-xl border border-border/30 bg-secondary/20 p-8 backdrop-blur-sm transition-all duration-300 hover:border-accent/50 hover:bg-secondary/40"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/20 ring-1 ring-accent/30 group-hover:bg-accent/30">
                    <Icon className="h-5 w-5 text-accent/80" />
                  </div>
                  <h3 className="mb-2 font-semibold text-foreground">{type.title}</h3>
                  <p className="text-sm text-muted-foreground/80">{type.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-border/30 px-6 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <SectionHeader title="Why Work With Trey" subtitle="The Partnership Advantage" />
            </div>

            <div className="space-y-4">
              {advantages.map((advantage, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-accent/20 ring-1 ring-accent/30">
                    <Sparkles className="h-3 w-3 text-accent" />
                  </div>
                  <p className="text-base leading-relaxed text-foreground/90">{advantage}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FeaturedPartnership inquiryHref="#inquiry" className="border-b border-border/30" />

      <section id="inquiry" className="border-b border-border/30 px-6 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12">
            <h2 className="mb-3 font-serif text-4xl font-bold italic">Start a Conversation</h2>
            <p className="text-lg text-muted-foreground/90">
              Tell us about your brand, campaign vision, and partnership goals. We review all serious
              inquiries and respond within 2-3 business days.
            </p>
          </div>

          <PartnershipInquiryForm />
        </div>
      </section>

      <InternalLinkCluster
        eyebrow="Explore The Work"
        title="See the music, visuals, and audience world a partnership plugs into."
        description="The strongest brand fit starts by understanding the official music, current visuals, and the direct fan pathway already built around Trey Trizzy."
        items={[
          {
            eyebrow: 'Listen now',
            title: 'Hear the current music',
            description: 'Start with the official releases that define Trey Trizzy\'s current sound and positioning.',
            href: '/listen',
          },
          {
            eyebrow: 'Watch the visual',
            title: 'View official visuals',
            description: 'See the production quality and creative direction behind the artist world.',
            href: '/watch',
          },
          {
            eyebrow: 'Join Fan Access',
            title: 'See the direct fan path',
            description: 'Understand how the audience moves from discovery into a deeper relationship.',
            href: '/fan-access',
          },
        ]}
      />

      <Footer />
    </>
  )
}
