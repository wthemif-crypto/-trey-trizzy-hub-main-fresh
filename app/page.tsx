import type { Metadata } from 'next'
import { ConsultationHomeTakeover } from '@/components/home/consultation-home-takeover'
import { Footer } from '@/components/layout/footer'
import { BreadcrumbJsonLd } from '@/components/seo/breadcrumb-json-ld'
import { CONSULTATION_RELEASE } from '@/lib/consultation-release'
import { getSiteSettings } from '@/lib/data-service'
import { isPreRelease } from '@/lib/campaign-timing'
import { PROMO_CONFIG } from '@/lib/promo-config'
import { absoluteUrl } from '@/lib/site-config'

export const dynamic = 'force-dynamic'

const currentReleaseLabel = PROMO_CONFIG.title || 'the current release'
const homepageDescription = isPreRelease()
  ? `Official premiere destination for Trey Trizzy's new EP ${currentReleaseLabel}. The project opens here first on ${CONSULTATION_RELEASE.birthdayReleaseDate}, with streaming platforms following on ${CONSULTATION_RELEASE.streamingPlatformsDate}.`
  : `Official premiere destination for Trey Trizzy's new EP ${currentReleaseLabel}. ${CONSULTATION_RELEASE.siteFirstMessage} ${CONSULTATION_RELEASE.streamingLaterMessage}`

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  const homepageTitle = settings.siteTitle || 'Trey Trizzy | Official Website'
  const homepageSocialTitle = `${settings.artistName} Official Website | Memphis Trap R&B`
  const homepageSocialDescription = homepageDescription
  const socialImage = absoluteUrl(PROMO_CONFIG.coverImage || settings.seoImageUrl || '/brand/trey-trizzy-logo-source.png')

  return {
    title: homepageTitle,
    description: homepageDescription,
    alternates: {
      canonical: 'https://www.treytrizzy.com/',
    },
    openGraph: {
      title: homepageSocialTitle,
      description: homepageSocialDescription,
      url: 'https://www.treytrizzy.com/',
      images: [
        {
          url: socialImage,
          alt: `${settings.artistName} official image`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: homepageSocialTitle,
      description: homepageSocialDescription,
      images: [socialImage],
    },
  }
}

export default async function HomePage() {
  const settings = await getSiteSettings()
  const artistStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'MusicGroup',
    '@id': 'https://www.treytrizzy.com/#artist',
    name: settings.artistName,
    description:
      `${settings.artistName} is a Memphis independent artist creating Trap R&B, with ${currentReleaseLabel} premiering first on TreyTrizzy.com as the center of the current era.`,
    url: 'https://www.treytrizzy.com/',
    image: absoluteUrl(PROMO_CONFIG.coverImage || settings.seoImageUrl || '/brand/trey-trizzy-logo-source.png'),
    genre: ['Trap R&B', 'Utility Music', 'The Human Standard'],
    sameAs: [
      'https://www.instagram.com/officialtreytrizzy/',
      'https://www.tiktok.com/@officialtreytrizzy',
      'https://www.youtube.com/@OfficialTreyTrizzy',
      'https://music.youtube.com/channel/UCKa-HHB4bRe-_7m4OoVqwVA',
      'https://open.spotify.com/artist/4tb0LivtE8bhyWV0eBkaiq',
      'https://music.apple.com/us/artist/trey-trizzy/1791117518',
      'https://music.amazon.com/artists/B00NJMUWI6/trey-trizzy',
      'https://tidal.com/artist/6007693',
      'https://www.bandlab.com/treytrizzy',
      'https://www.treytrizzy.com/',
    ],
  } as const
  const websiteStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://www.treytrizzy.com/#website',
    name: settings.artistName,
    url: 'https://www.treytrizzy.com/',
    description: homepageDescription,
    publisher: {
      '@type': 'MusicGroup',
      '@id': 'https://www.treytrizzy.com/#artist',
    },
  } as const
  const profilePageStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: 'https://www.treytrizzy.com/',
    description: homepageDescription,
    mainEntity: {
      '@type': 'MusicGroup',
      '@id': 'https://www.treytrizzy.com/#artist',
      name: settings.artistName,
      url: 'https://www.treytrizzy.com/',
    },
  } as const
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(artistStructuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteStructuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageStructuredData) }}
      />
      <BreadcrumbJsonLd />
      <ConsultationHomeTakeover />
      <Footer />
    </>
  )
}
