'use client'

import Link from 'next/link'
import { artist, siteSettings } from '@/lib/data'
import { PlatformLogo, getPlatformLabel } from '@/components/ui/platform-logo'
import { getValidSocialLinks } from '@/lib/social-links'
import { latestCampaign } from '@/lib/latest-campaign'

const footerLinks = [
  {
    title: 'Explore',
    links: [
      { label: 'Latest', href: '/latest' },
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
  const socialLinks = getValidSocialLinks(artist.socialLinks)
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border/30 bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        {/* Main footer content */}
        <div className="grid gap-10 md:gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block group">
              <span className="font-serif text-3xl font-bold italic text-balance transition-colors group-hover:text-accent">
                {siteSettings.artistName}
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground/80">
              {artist.shortBio}
            </p>
            <Link
              href="/latest"
              className="mt-5 inline-flex rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-accent/90 transition hover:border-accent/35 hover:bg-accent/15"
            >
              New | {latestCampaign.title}
            </Link>

            {/* Social links */}
            <div className="mt-8 flex gap-3">
              {socialLinks.map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-10 w-10 items-center justify-center rounded-full bg-secondary/50 text-muted-foreground/60 transition-all duration-200 hover:bg-accent hover:text-accent-foreground hover:scale-110 active:scale-95"
                  aria-label={getPlatformLabel(platform)}
                >
                  <PlatformLogo
                    platform={platform}
                    brand
                    className="h-5 w-5 transition-transform transition-colors group-hover:scale-110 group-hover:text-accent-foreground"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground/70">
                {section.title}
              </h3>
              <ul className="mt-6 space-y-3.5">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-block text-sm font-medium text-muted-foreground/80 transition-colors duration-200 hover:translate-x-0.5 hover:text-foreground"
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
        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-border/20 pt-8 md:flex-row">
          <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground/60">
            Copyright {currentYear} {siteSettings.footerText}
          </p>
          <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground/60">
            Official Trey Trizzy site
          </p>
        </div>
      </div>
    </footer>
  )
}

