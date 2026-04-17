'use client'

import type { SocialLinks as SocialLinksType } from '@/types'
import { ExternalLink } from 'lucide-react'
import { PlatformLogo, getPlatformLabel } from '@/components/ui/platform-logo'
import { SectionHeader } from '@/components/ui/section-header'
import { getValidSocialLinks } from '@/lib/social-links'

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
          {links.map(([platform, url]) => {
            return (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="group glass-card flex items-center gap-4 rounded-xl p-5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  <PlatformLogo
                    platform={platform}
                    brand
                    className="h-5 w-5 transition-colors group-hover:text-accent-foreground"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-medium transition-colors group-hover:text-accent">
                    {getPlatformLabel(platform)}
                  </h3>
                  <p className="truncate text-sm text-muted-foreground">
                    Follow
                  </p>
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
