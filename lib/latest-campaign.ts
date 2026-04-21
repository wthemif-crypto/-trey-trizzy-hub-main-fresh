import { PROMO_CONFIG } from '@/lib/promo-config'
import { THE_CONSULTATION } from '@/lib/official-links'
import {
  RELEASE_COVER_ART,
  getYouTubeThumbnail,
  getReleaseById,
  getTracksByReleaseId,
} from '@/lib/data'
import { formatRuntime } from '@/lib/content-metadata'
import { getOhMyCanonicalFacts, normalizeOhMyRelease } from '@/lib/oh-my'

type CampaignLink = {
  platform: string
  label: string
  description: string
  href: string
}

type CampaignAngle = {
  title: string
  description: string
}

type CampaignSnapshot = {
  label: string
  value: string
}

type CampaignImage = {
  src: string
  alt: string
  label: string
  caption: string
}

const ohMyFacts = getOhMyCanonicalFacts()
const releaseRecord = getReleaseById('1')
const ohMyRelease = releaseRecord ? normalizeOhMyRelease(releaseRecord) : null
const ohMyReleaseTracks = getTracksByReleaseId('1')
const ohMyRuntime = ohMyReleaseTracks.length
  ? formatRuntime(ohMyReleaseTracks.reduce((sum, track) => sum + track.duration, 0))
  : formatRuntime(ohMyFacts.runtimeSeconds)
const ohMyReleaseDate = ohMyRelease
  ? ohMyFacts.releaseDateLabel
  : ohMyFacts.releaseDateLabel

export const latestCampaign = {
  pageTitle: 'Latest',
  eyebrow: 'New Release',
  title: 'Oh My',
  subtitle:
    '"Oh My" flips Tweet\'s "Oops (Oh My)" into something darker and more Memphis. It\'s about knowing someone\'s about to play you, but staying cool about it. Less heartbreak, more sarcasm and confidence.',
  heroHighlights: ['Trap R&B', 'Video out now', 'Memphis, TN', 'New EP coming'],
  overview: {
    lead:
      'Trey Trizzy is an independent artist from Memphis making dark, melodic R&B with real emotion and real confidence.',
    body:
      '"Oh My" is about seeing the games before they happen and not letting it break you. Instead of being hurt, Trey meets it with sarcasm and unbothered energy. The track is smooth but has bite.',
    quote: 'Real stories. Real feelings.',
  },
  snapshot: [
    { label: 'Format', value: 'Single' },
    { label: 'Released', value: ohMyReleaseDate },
    { label: 'Length', value: ohMyRuntime },
    { label: 'Video', value: ohMyFacts.videoPublishedLabel },
    { label: 'Genre', value: 'Trap R&B' },
    { label: 'From', value: 'Memphis, TN' },
    { label: 'Next up', value: 'The Consultation | April 23, 2026' },
  ] satisfies CampaignSnapshot[],
  pressAngles: [
    {
      title: 'Independent from Memphis',
      description:
        'Trey is building his own lane, staying true to Memphis and creating something original.',
    },
    {
      title: 'Strong visuals',
      description:
        'The official video is out now. Watch it on YouTube or right here on the site.',
    },
    {
      title: 'Real emotion',
      description:
        'The song hits a balance between tension and smooth melody that makes it stick.',
    },
    {
      title: 'More music coming',
      description:
        '"Oh My" is just the start. The Consultation EP drops April 23, 2026.',
    },
  ] satisfies CampaignAngle[],
  officialLinks: [
    {
      platform: 'website',
      label: 'Official site',
      description: 'Campaign home, contact, and artist hub.',
      href: 'https://www.treytrizzy.com',
    },
    {
      platform: 'spotify',
      label: 'Spotify',
      description: 'Primary streaming link for "Oh My."',
      href: 'https://open.spotify.com/track/62iGNBpNmRqvhGGit77xFB',
    },
    {
      platform: 'appleMusic',
      label: 'Apple Music',
      description: 'Direct song link for Apple listeners.',
      href: 'https://music.apple.com/us/song/oh-my/1892055037',
    },
    {
      platform: 'amazonMusic',
      label: 'Amazon Music',
      description: 'Official Amazon Music release page.',
      href: 'https://music.amazon.com/albums/B0GWFPGG9Y',
    },
    {
      platform: 'youtube',
      label: 'Official video',
      description: 'Watch the "Oh My" visual on YouTube.',
      href: 'https://www.youtube.com/watch?v=L9HkoO1aGLs',
    },
    {
      platform: 'bandlab',
      label: 'BandLab',
      description: 'Official BandLab post for the single rollout.',
      href: 'https://www.bandlab.com/post/9763f3cb1b3b435b817d6270108998f2_1f3267cb97494fd9b55d29bb5f1d0d88',
    },
  ] satisfies CampaignLink[],
  selectedImages: [
    {
      src: '/images/trey-studio.jpeg',
      alt: 'Trey Trizzy studio portrait in low light.',
      label: 'Studio',
      caption: 'In the studio where the music gets made.',
    },
    {
      src: '/images/trey-rooftop.jpeg',
      alt: 'Trey Trizzy rooftop portrait.',
      label: 'Rooftop',
      caption: 'Portrait from a recent shoot.',
    },
    {
      src: '/images/trey-cityscape.jpeg',
      alt: 'Trey Trizzy city portrait with skyline backdrop.',
      label: 'Memphis',
      caption: 'Home city, always.',
    },
  ] satisfies CampaignImage[],
  featuredVideo: {
    title: 'Oh My',
    heading: 'Official Music Video',
    description:
      'Watch the official video for "Oh My" right here or on YouTube.',
    href: '/watch/L9HkoO1aGLs',
    externalHref: 'https://www.youtube.com/watch?v=L9HkoO1aGLs',
    thumbnail: getYouTubeThumbnail('L9HkoO1aGLs'),
  },
  nextRelease: {
    title: PROMO_CONFIG.title,
    type: PROMO_CONFIG.type,
    releaseDate: 'April 23, 2026',
    image: THE_CONSULTATION.coverImage,
    description:
      `"Oh My" is just the beginning. ${THE_CONSULTATION.title} EP drops April 23.`,
  },
  contact: {
    email: 'contact@treytrizzy.com',
    website: 'https://www.treytrizzy.com',
  },
  heroArt: RELEASE_COVER_ART['1'],
} as const
