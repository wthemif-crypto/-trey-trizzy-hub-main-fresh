'use client'

import type { SocialLinks as SocialLinksType } from '@/types'
import { 
  Music2,
  Youtube,
  Instagram,
  Twitter,
  ExternalLink
} from 'lucide-react'
import { SectionHeader } from '@/components/ui/section-header'

interface SocialLinksProps {
  socialLinks: SocialLinksType
}

const platformConfig: Record<string, { icon: typeof Music2; label: string }> = {
  spotify: { icon: Music2, label: 'Spotify' },
  appleMusic: { icon: Music2, label: 'Apple Music' },
  soundcloud: { icon: Music2, label: 'SoundCloud' },
  youtube: { icon: Youtube, label: 'YouTube' },
  instagram: { icon: Instagram, label: 'Instagram' },
  twitter: { icon: Twitter, label: 'X (Twitter)' },
  tiktok: { icon: Music2, label: 'TikTok' },
  website: { icon: ExternalLink, label: 'Website' },
}

export function SocialLinks({ socialLinks }: SocialLinksProps) {
  const links = Object.entries(socialLinks).filter(([, url]) => url)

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
            const config = platformConfig[platform]
            if (!config) return null
            const Icon = config.icon

            return (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-xl bg-secondary/30 p-5 transition-all hover:bg-secondary/50"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-medium transition-colors group-hover:text-accent">
                    {config.label}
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
