'use client'

import type { SocialLinks as SocialLinksType } from '@/types'
import { SectionHeader } from '@/components/ui/section-header'
import { getValidSocialLinks } from '@/lib/social-links'
import { SocialProfileCard } from '@/components/social/social-profile-card'

interface SocialLinksProps {
  socialLinks: SocialLinksType
}

export function SocialLinks({ socialLinks }: SocialLinksProps) {
  const links = getValidSocialLinks(socialLinks)

  if (links.length === 0) return null

  return (
    <section className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          title="Connect"
          subtitle="Social"
        />
        
        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:mt-12 lg:grid-cols-4">
          {links.map(([platform, url]) => (
            <SocialProfileCard
              key={platform}
              platform={platform}
              href={url}
              className="glass-card border-white/8 bg-white/5 hover:bg-white/7"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
