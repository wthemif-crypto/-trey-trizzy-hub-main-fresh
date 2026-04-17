import type { GalleryItem } from '@/types'
import { RELEASE_COVER_ART } from '@/lib/data'
import { siteImages } from '@/lib/site-images'

export const galleryCategories = [
  {
    id: 'campaign',
    label: 'Campaign',
    description: 'Release photography and promotional imagery.',
  },
  {
    id: 'press',
    label: 'Press',
    description: 'Editorial portraits and media-ready visuals.',
  },
  {
    id: 'studio',
    label: 'Studio',
    description: 'Behind-the-scenes sessions and creative work moments.',
  },
  {
    id: 'artwork',
    label: 'Artwork',
    description: 'Cover art and release design assets.',
  },
] as const

export const galleryItems: GalleryItem[] = [
  {
    id: 'studio-session',
    title: 'Studio night',
    description: 'A candid session moment during the latest production run.',
    imageUrl: siteImages.galleryStudio,
    category: 'studio',
    badge: 'Studio',
    featured: true,
    publishedAt: new Date('2025-09-18T00:00:00.000Z'),
  },
  {
    id: 'cityscape-promo',
    title: 'Cityscape campaign',
    description: 'A moody urban frame used for the latest rollout visuals.',
    imageUrl: siteImages.galleryCityscape,
    category: 'campaign',
    badge: 'Campaign',
    featured: true,
    publishedAt: new Date('2025-10-02T00:00:00.000Z'),
  },
  {
    id: 'rooftop-still',
    title: 'Rooftop still',
    description: 'A signature portrait from the campaign shoot.',
    imageUrl: siteImages.galleryRooftop,
    category: 'campaign',
    badge: 'Campaign',
    publishedAt: new Date('2025-10-12T00:00:00.000Z'),
  },
  {
    id: 'press-portrait',
    title: 'Press portrait',
    description: 'Editorial photography created for press coverage.',
    imageUrl: siteImages.press,
    category: 'press',
    badge: 'Press',
    featured: true,
    publishedAt: new Date('2025-09-05T00:00:00.000Z'),
  },
  {
    id: 'oh-my-artwork',
    title: 'Oh My cover art',
    description: 'Single artwork used for the latest campaign messaging.',
    imageUrl: RELEASE_COVER_ART['1'],
    category: 'artwork',
    badge: 'Artwork',
    publishedAt: new Date('2025-08-20T00:00:00.000Z'),
  },
  {
    id: 'grandmas-artwork',
    title: "Grandma's cover art",
    description: 'Cover artwork from the recent single rollout.',
    imageUrl: RELEASE_COVER_ART['2'],
    category: 'artwork',
    badge: 'Artwork',
    publishedAt: new Date('2025-06-25T00:00:00.000Z'),
  },
  {
    id: 'treasured-artwork',
    title: 'Treasured artwork',
    description: 'Design asset from a standout release visual campaign.',
    imageUrl: RELEASE_COVER_ART['3'],
    category: 'artwork',
    badge: 'Artwork',
    publishedAt: new Date('2025-04-02T00:00:00.000Z'),
  },
  {
    id: 'press-still-story',
    title: 'Studio narrative',
    description: 'A quiet portrait used for storytelling and features.',
    imageUrl: siteImages.story,
    category: 'press',
    badge: 'Press',
    publishedAt: new Date('2025-08-01T00:00:00.000Z'),
  },
]

export function getGalleryItems() {
  return galleryItems
}

export function getFeaturedGalleryItems() {
  return galleryItems.filter((item) => item.featured)
}
