import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeader } from '@/components/ui/section-header'
import { TREY_TRIZZY_SOCIAL_PROFILES } from '@/lib/official-links'
import { SocialProfileCard } from '@/components/social/social-profile-card'

export function SocialConnectSection() {
  return (
    <section className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.18),_transparent_38%),linear-gradient(135deg,rgba(16,16,20,0.98),rgba(24,24,30,0.88))] shadow-xl shadow-black/20">
          <div className="grid gap-10 px-6 py-8 md:px-10 md:py-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <SectionHeader
                title="Stay Connected"
                subtitle="Official Channels"
              />
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground/85">
                Official channels, one place. Follow the journey, stay close, and never miss what's next.
              </p>
              <div className="mt-8">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-5 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-gold transition hover:border-gold/40 hover:bg-gold/15"
                >
                  The story
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {TREY_TRIZZY_SOCIAL_PROFILES.map((profile) => (
                <SocialProfileCard
                  key={profile.platform}
                  platform={profile.platform}
                  label={profile.label}
                  href={profile.href}
                  className="hover:border-gold/30"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
