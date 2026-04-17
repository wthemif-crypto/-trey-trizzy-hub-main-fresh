import { Metadata } from 'next'
import { siteSettings } from '@/lib/data'
import { AboutHero } from '@/components/about/about-hero'
import { ArtistBio } from '@/components/about/artist-bio'
import { AtAGlance } from '@/components/about/at-a-glance'
import { AppPurpose } from '@/components/about/app-purpose'
import { AboutClosing } from '@/components/about/about-closing'
import { InquirySection } from '@/components/contact/inquiry-section'
import { ContactSection } from '@/components/about/contact-section'
import { Footer } from '@/components/layout/footer'

export const metadata: Metadata = {
  title: 'About | Trey Trizzy',
  description: `More than an artist. A story still unfolding. Learn about ${siteSettings.artistName}'s journey, vision, and what drives the music.`,
}

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <ArtistBio />
      <AtAGlance />
      <AppPurpose />
      <AboutClosing />
      <InquirySection />
      <ContactSection />
      <Footer />
    </>
  )
}
