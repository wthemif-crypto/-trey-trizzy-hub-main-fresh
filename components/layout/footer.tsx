'use client'

import Link from 'next/link'
import { artist, siteSettings } from '@/lib/data'
import { 
  Music2,
  Youtube,
  Instagram,
  Twitter
} from 'lucide-react'

const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  spotify: Music2,
  appleMusic: Music2,
  soundcloud: Music2,
  youtube: Youtube,
  instagram: Instagram,
  twitter: Twitter,
  tiktok: Music2,
}

const footerLinks = [
  {
    title: 'Explore',
    links: [
      { label: 'Listen', href: '/listen' },
      { label: 'Watch', href: '/watch' },
      { label: 'Read', href: '/read' },
      { label: 'Merch', href: '/merch' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/about#contact' },
      { label: 'Press Kit', href: '/about#press' },
      { label: 'Fan Access', href: '/fan-access' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
    ],
  },
]

export function Footer() {
  const socialLinks = Object.entries(artist.socialLinks).filter(([, url]) => url)

  return (
    <footer className="border-t border-border/30 bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        {/* Main footer content */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block">
              <span className="font-serif text-2xl font-bold italic">
                {siteSettings.artistName}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground leading-relaxed">
              {artist.shortBio}
            </p>
            
            {/* Social links */}
            <div className="mt-6 flex gap-3">
              {socialLinks.map(([platform, url]) => {
                const Icon = socialIcons[platform] || Music2
                return (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                    aria-label={platform}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider">
                {section.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/30 pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground">
            {siteSettings.footerText}
          </p>
          <p className="text-sm text-muted-foreground">
            Built with love
          </p>
        </div>
      </div>
    </footer>
  )
}
