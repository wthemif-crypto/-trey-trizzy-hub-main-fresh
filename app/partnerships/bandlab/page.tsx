import { Metadata } from 'next'
import { ArrowRight, Play } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { SectionHeader } from '@/components/ui/section-header'
import { BandlabCampaignVideo } from '@/components/partnerships/bandlab-campaign-video'
import { Footer } from '@/components/layout/footer'
import { BreadcrumbJsonLd } from '@/components/seo/breadcrumb-json-ld'

export const metadata: Metadata = {
  title: 'BandLab Campaign | Partnerships | Trey Trizzy',
  description:
    'Case study of the BandLab x Trey Trizzy branded content campaign. A music-driven partnership demonstrating creative excellence, platform integration, and audience impact.',
}

const featuredPoints = [
  'Original short-form branded content',
  'Platform-led creative integration',
  'Social rollout support',
  'Audience-facing brand storytelling',
]

export default function BandLabCaseStudyPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Partnerships', path: '/partnerships' },
          { name: 'BandLab Campaign', path: '/partnerships/bandlab' },
        ]}
      />

      <section className="border-b border-border/30 px-6 py-20 md:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-block">
            <span className="rounded-full border border-accent/30 bg-accent/20 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-accent/90">
              Case Study
            </span>
          </div>

          <h1 className="mb-4 font-serif text-5xl font-bold italic leading-tight text-balance sm:text-6xl md:text-7xl">
            BandLab x <br /> Trey Trizzy
          </h1>

          <p className="mx-auto mb-8 max-w-2xl text-xl leading-relaxed text-muted-foreground/90">
            A music-driven branded content campaign built through creativity, platform integration, and
            visual storytelling.
          </p>

          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="#campaign-media">
              <Button size="lg">
                Watch Campaign
                <Play className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/partnerships#inquiry">
              <Button size="lg" variant="outline">
                Send Inquiry
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section id="campaign-media" className="border-b border-border/30 px-6 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:items-center">
            <BandlabCampaignVideo
              className="mx-auto w-full max-w-[440px] lg:mx-0"
              label="Featured campaign asset"
            />

            <div className="rounded-[32px] border border-white/10 bg-[linear-gradient(145deg,rgba(16,16,16,0.92),rgba(29,29,29,0.8))] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.25)]">
              <span className="inline-block rounded-full border border-accent/30 bg-accent/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent/90">
                Featured Partnership
              </span>

              <h2 className="mt-5 font-serif text-3xl font-bold italic text-balance sm:text-4xl">
                BandLab x Trey Trizzy
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground/90 sm:text-lg">
                Trey Trizzy partnered with BandLab to create original branded content built around music,
                creativity, and platform storytelling.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {featuredPoints.map((point) => (
                  <div
                    key={point}
                    className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-muted-foreground/85"
                  >
                    {point}
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/partnerships#inquiry">
                  <Button className="w-full sm:w-auto">
                    Send Inquiry
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/partnerships">
                  <Button variant="outline" className="w-full sm:w-auto">
                    Back to Partnerships
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border/30 px-6 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12">
            <SectionHeader title="Campaign Overview" subtitle="The Strategy" />
          </div>

          <div className="prose prose-invert max-w-none">
            <p className="text-lg leading-relaxed text-muted-foreground/90">
              Trey Trizzy partnered with BandLab to create original branded content centered on creative
              workflow, platform usage, and artist-led storytelling. The campaign was built to feel native
              to the audience while clearly representing the platform and its creative capabilities.
            </p>

            <p className="mt-6 text-lg leading-relaxed text-muted-foreground/90">
              The partnership demonstrates Trey Trizzy&apos;s ability to execute brand-aligned content without
              compromising artistic identity, maintain professional production standards, and deliver
              visuals that resonate with both platform users and broader creative audiences.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-border/30 px-6 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <SectionHeader title="Deliverables" subtitle="Campaign Execution" />
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {[
              {
                title: 'Original Content',
                description:
                  'Short-form branded videos created specifically for the campaign with music, visuals, and platform storytelling.',
              },
              {
                title: 'Platform Integration',
                description:
                  'Content designed to showcase platform features and creative capabilities through authentic use and artist perspective.',
              },
              {
                title: 'Social Rollout',
                description:
                  'Campaign-ready content formatted and optimized for social platform distribution and audience engagement.',
              },
              {
                title: 'Brand Alignment',
                description:
                  'Visual presentation, messaging, and creative direction aligned with brand goals while maintaining artistic authenticity.',
              },
              {
                title: 'Audience Storytelling',
                description:
                  'Campaign framed around real creative workflow and audience-facing narrative that builds connection and credibility.',
              },
              {
                title: 'Professional Execution',
                description:
                  'Complete campaign lifecycle from concept development through delivery, with revision handling and rollout support.',
              },
            ].map((item, idx) => (
              <div key={idx} className="rounded-xl border border-border/30 bg-secondary/20 p-8 backdrop-blur-sm">
                <h3 className="mb-3 text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground/80">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border/30 px-6 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12">
            <SectionHeader title="Creative Process" subtitle="Approach" />
          </div>

          <div className="space-y-6">
            {[
              {
                step: '01',
                title: 'Concept Development',
                description:
                  'Initial collaboration to align creative vision, identify key brand messages, and define campaign scope and goals.',
              },
              {
                step: '02',
                title: 'Creative Ideation',
                description:
                  'Development of visual concepts, storytelling approaches, and creative execution strategies that blend platform and artistic identity.',
              },
              {
                step: '03',
                title: 'Production & Development',
                description:
                  'Creation of original content with professional production standards, incorporating creative feedback and brand requirements.',
              },
              {
                step: '04',
                title: 'Feedback & Revision',
                description:
                  'Collaborative revision process to refine content, address brand feedback, and ensure alignment with campaign vision.',
              },
              {
                step: '05',
                title: 'Final Delivery',
                description:
                  'Delivery of finished campaign assets in formats optimized for social distribution and platform requirements.',
              },
              {
                step: '06',
                title: 'Rollout Support',
                description:
                  'Campaign support through launch phase, including optimization and engagement follow-through as needed.',
              },
            ].map((phase, idx) => (
              <div key={idx} className="flex gap-6 border-b border-border/20 pb-6 last:border-0 last:pb-0">
                <div className="flex-shrink-0">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 ring-1 ring-accent/30">
                    <span className="text-sm font-semibold text-accent">{phase.step}</span>
                  </div>
                </div>
                <div className="flex-grow">
                  <h3 className="mb-1 font-semibold text-foreground">{phase.title}</h3>
                  <p className="text-sm text-muted-foreground/80">{phase.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border/30 px-6 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-2xl border border-border/30 bg-secondary/40 p-8 backdrop-blur-sm md:p-12">
            <h2 className="mb-6 font-serif text-3xl font-bold italic">Why This Partnership Matters</h2>

            <div className="space-y-6">
              <p className="text-base leading-relaxed text-muted-foreground/90">
                This campaign serves as proof that Trey Trizzy can execute professional brand partnerships
                with creative excellence. It demonstrates the ability to create brand-aligned content
                without sacrificing artistic identity, maintain production standards, and deliver visuals
                that feel natural to both the platform and the audience.
              </p>

              <p className="text-base leading-relaxed text-muted-foreground/90">
                For brands considering a partnership, this case study shows what professional collaboration
                looks like: clear communication, creative problem-solving, professional execution, and
                content that drives real engagement and brand value.
              </p>

              <p className="text-base leading-relaxed text-muted-foreground/90">
                The partnership also reflects Trey Trizzy&apos;s cross-platform presence and credibility as a
                content creator. With audiences across music platforms, social media, and creative
                communities, partnerships have built-in reach and authentic connection potential.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-4 font-serif text-4xl font-bold italic text-balance">
            Bring Your Brand Into the Story
          </h2>

          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground/90">
            For select campaigns, sponsored creative, and artist-led partnerships, contact Trey Trizzy to
            discuss how we can collaborate.
          </p>

          <Link href="/partnerships#inquiry">
            <Button size="lg">
              Send Partnership Inquiry
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}
