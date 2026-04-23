import { Metadata } from 'next'
import { AboutHero } from '@/components/about/about-hero'
import { ArtistBio } from '@/components/about/artist-bio'
import { AtAGlance } from '@/components/about/at-a-glance'
import { AppPurpose } from '@/components/about/app-purpose'
import { AboutClosing } from '@/components/about/about-closing'
import { SocialLinks } from '@/components/about/social-links'
import { InquirySection } from '@/components/contact/inquiry-section'
import { ContactSection } from '@/components/about/contact-section'
import { Footer } from '@/components/layout/footer'
import { InternalLinkCluster } from '@/components/site/internal-link-cluster'
import { BreadcrumbJsonLd } from '@/components/seo/breadcrumb-json-ld'
import { getSiteSettings } from '@/lib/data-service'

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()

  return {
    title: `About | ${settings.artistName}`,
    description: `Meet ${settings.artistName}: ${settings.shortBio || settings.tagline}`,
  }
}

export default async function AboutPage() {
  const settings = await getSiteSettings()

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'About', path: '/about' }]} />

      <AboutHero
        artistName={settings.artistName}
        shortBio={settings.shortBio}
        heroImage={settings.heroImage}
      />
      <ArtistBio bio={settings.artistBio} imageSrc={settings.profileImage} />
      <AtAGlance />
      <AppPurpose />
      <AboutClosing />
      <SocialLinks socialLinks={settings.socialLinks} />
      <InquirySection />
      <ContactSection contactEmail={settings.contactEmail} location={settings.location} />
      <InternalLinkCluster
        eyebrow="Go Deeper"
        title="Take the story back to the music."
        description="If the artist perspective resonates, the next step is to hear the records, watch the visuals, or enter Fan Access for the direct channel."
        items={[
          {
            eyebrow: 'Listen now',
            title: 'Hear the official music',
            description: 'Move from Trey Trizzy\'s story into the catalog that carries it.',
            href: '/listen',
          },
          {
            eyebrow: 'Watch the visual',
            title: 'See the official videos',
            description: 'Watch the visual world around the songs and the current era.',
            href: '/watch',
          },
          {
            eyebrow: 'Join Fan Access',
            title: 'Stay close to the next release',
            description: 'Enter for direct updates, early music, and members-first drops.',
            href: '/fan-access',
          },
        ]}
      />
      <Footer />
    </>
  )
}
