import { Metadata } from 'next'
import { artist, releases, siteSettings } from '@/lib/data'
import { AboutHero } from '@/components/about/about-hero'
import { ArtistBio } from '@/components/about/artist-bio'
import { Discography } from '@/components/about/discography'
import { PressKit } from '@/components/about/press-kit'
import { ContactForm } from '@/components/about/contact-form'
import { SocialLinks } from '@/components/about/social-links'
import { SettingsSection } from '@/components/about/settings-section'
import { Footer } from '@/components/layout/footer'

export const metadata: Metadata = {
  title: 'About',
  description: `Learn more about ${siteSettings.artistName}. Bio, discography, press kit, and booking information.`,
}

export default function AboutPage() {
  return (
    <>
      <AboutHero artist={artist} />
      <ArtistBio artist={artist} />
      <Discography releases={releases} />
      <PressKit artist={artist} />
      <ContactForm />
      <SocialLinks socialLinks={artist.socialLinks} />
      <SettingsSection />
      <Footer />
    </>
  )
}
