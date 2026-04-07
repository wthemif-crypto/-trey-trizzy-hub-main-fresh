// Trey Trizzy - Sample Data
// This file contains placeholder data for development
// Replace with actual CMS/database data in production
// No fake analytics, comments, or stream counts

import type {
  Artist,
  Release,
  Track,
  Video,
  Post,
  FeaturedShelf,
  SiteSettings,
} from '@/types'

// Static date to avoid hydration mismatches between server and client
const STATIC_DATE = new Date('2024-01-01T00:00:00.000Z')

export const artist: Artist = {
  id: '1',
  name: 'Trey Trizzy',
  stageName: 'Trey Trizzy',
  bio: `Born and raised in Memphis, Trey Trizzy brings raw emotion and authentic storytelling to every track. With influences spanning from classic soul to modern trap, his sound is a unique blend that resonates with listeners who crave genuine artistry.

His music explores themes of ambition, late-night contemplation, and the journey of self-discovery. Every verse is a window into his world—unfiltered and unapologetic.`,
  shortBio: 'Memphis artist crafting raw, emotional soundscapes.',
  location: 'Memphis, TN',
  genres: ['Hip-Hop', 'R&B', 'Soul'],
  socialLinks: {
    spotify: 'https://spotify.com',
    appleMusic: 'https://music.apple.com',
    soundcloud: 'https://soundcloud.com',
    youtube: 'https://youtube.com',
    instagram: 'https://instagram.com',
    twitter: 'https://twitter.com',
    tiktok: 'https://tiktok.com',
  },
  pressKit: {
    bio: 'Full press bio available upon request.',
    highResPhotos: [],
    pressQuotes: [
      {
        quote: 'A voice that cuts through the noise.',
        source: 'Music Publication',
      },
    ],
  },
  createdAt: STATIC_DATE,
  updatedAt: STATIC_DATE,
}

export const siteSettings: SiteSettings = {
  artistName: 'Trey Trizzy',
  tagline: 'Sound without boundaries',
  heroHeadline: 'Enter the Universe',
  heroSubheadline: 'Where sound meets soul',
  newsletterHeadline: 'Stay Connected',
  newsletterDescription: 'Be the first to hear new releases and exclusive content.',
  footerText: '© 2024 Trey Trizzy. All rights reserved.',
  maintenanceMode: false,
  socialLinks: artist.socialLinks,
  seoTitle: 'Trey Trizzy | Official Artist Hub',
  seoDescription: 'The official home of Trey Trizzy. Listen to the latest music, watch exclusive videos, and join the community.',
}

// Sample releases - replace with actual content
export const releases: Release[] = [
  {
    id: '4',
    title: "Grandma's",
    type: 'single',
    releaseDate: new Date('2026-04-01T00:00:00.000Z'),
    description: 'A tribute to family, roots, and the love that shaped us. Out now on all platforms.',
    tracks: [],
    streamingLinks: {
      spotify: 'https://open.spotify.com/album/0NdCRA8REi3lrIPPDC60N2?si=bFnzLtwPSoWcHJiRLl2fxw',
      appleMusic: 'https://music.apple.com/us/album/grandmas/1885573674?i=1885573675',
      amazonMusic: 'https://music.amazon.com/albums/B0GSGKL478?ref=dm_sh_iiXolmQlnYGgjSLVcBO1FlKFb',
      youtube: 'https://youtube.com/playlist?list=OLAK5uy_kevX2Z_bTx5qo5L-oDwTdMchAYVmLTZmI&si=',
    },
    isFeatured: true,
    isPublic: true,
    mood: ['Smooth Vibes', 'Raw Confessions'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '1',
    title: 'Midnight Confessions',
    type: 'ep',
    releaseDate: new Date('2024-06-15T00:00:00.000Z'),
    description: 'A journey through late-night thoughts and raw emotions.',
    tracks: [],
    streamingLinks: {
      spotify: 'https://spotify.com',
      appleMusic: 'https://music.apple.com',
    },
    isFeatured: false,
    isPublic: true,
    mood: ['Late Night', 'Smooth Vibes'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '2',
    title: 'Memphis Energy',
    type: 'single',
    releaseDate: new Date('2024-08-01T00:00:00.000Z'),
    description: 'Pure Memphis sound.',
    tracks: [],
    streamingLinks: {
      spotify: 'https://spotify.com',
      appleMusic: 'https://music.apple.com',
    },
    isFeatured: false,
    isPublic: true,
    mood: ['Memphis Energy', 'Raw Confessions'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '3',
    title: 'Golden Hour',
    type: 'single',
    releaseDate: new Date('2024-09-20T00:00:00.000Z'),
    description: 'Smooth vibes for the evening.',
    tracks: [],
    streamingLinks: {
      spotify: 'https://spotify.com',
      appleMusic: 'https://music.apple.com',
    },
    isFeatured: false,
    isPublic: true,
    mood: ['Smooth Vibes'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
]

// Sample tracks
export const tracks: Track[] = [
  {
    id: '6',
    title: "Grandma's",
    duration: 198,
    trackNumber: 1,
    isExplicit: false,
    releaseId: '4',
    isPublic: true,
    isMembersOnly: false,
  },
  {
    id: '1',
    title: 'Intro',
    duration: 142,
    trackNumber: 1,
    isExplicit: false,
    releaseId: '1',
    isPublic: true,
    isMembersOnly: false,
  },
  {
    id: '2',
    title: 'Late Night Drive',
    duration: 234,
    trackNumber: 2,
    isExplicit: true,
    releaseId: '1',
    isPublic: true,
    isMembersOnly: false,
  },
  {
    id: '3',
    title: 'Confessions',
    duration: 198,
    trackNumber: 3,
    isExplicit: true,
    releaseId: '1',
    isPublic: true,
    isMembersOnly: false,
  },
  {
    id: '4',
    title: 'Memphis Energy',
    duration: 210,
    trackNumber: 1,
    isExplicit: true,
    releaseId: '2',
    isPublic: true,
    isMembersOnly: false,
  },
  {
    id: '5',
    title: 'Golden Hour',
    duration: 256,
    trackNumber: 1,
    isExplicit: false,
    releaseId: '3',
    isPublic: true,
    isMembersOnly: false,
  },
]

// Sample videos
export const videos: Video[] = [
  {
    id: '1',
    title: 'Late Night Drive (Official Video)',
    description: 'The official music video for Late Night Drive.',
    type: 'music_video',
    duration: 234,
    releaseDate: new Date('2024-06-20T00:00:00.000Z'),
    isFeatured: true,
    isPublic: true,
    isMembersOnly: false,
    relatedReleaseId: '1',
    tags: ['official', 'music video'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '2',
    title: 'Studio Session',
    description: 'Behind the scenes of the Midnight Confessions sessions.',
    type: 'behind_the_scenes',
    duration: 480,
    releaseDate: new Date('2024-06-25T00:00:00.000Z'),
    isFeatured: false,
    isPublic: true,
    isMembersOnly: false,
    tags: ['behind the scenes', 'studio'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '3',
    title: 'Memphis Energy (Visualizer)',
    description: 'Visual experience for Memphis Energy.',
    type: 'visualizer',
    duration: 210,
    releaseDate: new Date('2024-08-05T00:00:00.000Z'),
    isFeatured: false,
    isPublic: true,
    isMembersOnly: false,
    relatedReleaseId: '2',
    tags: ['visualizer'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
]

// Sample posts
export const posts: Post[] = [
  {
    id: '1',
    title: 'Midnight Confessions: The Story Behind the EP',
    slug: 'midnight-confessions-story',
    excerpt: 'A deep dive into the making of my latest project.',
    content: `Every track on this EP represents a different moment of clarity that only comes when the world goes quiet.

The recording process was intimate—just me, the mic, and whatever emotions surfaced that night. There's no filter here, no pretense. This is as real as it gets.`,
    category: 'behind_the_music',
    tags: ['EP', 'Behind the Music'],
    publishedAt: new Date('2024-06-15T00:00:00.000Z'),
    isPublished: true,
    isFeatured: true,
    author: 'Trey Trizzy',
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '2',
    title: 'New Visual Coming Soon',
    slug: 'new-visual-coming-soon',
    excerpt: 'Something special is in the works.',
    content: 'Stay tuned for the next visual experience.',
    category: 'updates',
    tags: ['Announcement', 'Video'],
    publishedAt: new Date('2024-09-01T00:00:00.000Z'),
    isPublished: true,
    isFeatured: false,
    author: 'Trey Trizzy',
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
]

// Featured shelves for homepage
export const featuredShelves: FeaturedShelf[] = [
  {
    id: '1',
    title: 'Late Night',
    subtitle: 'For the midnight hours',
    type: 'releases',
    mood: 'Late Night',
    itemIds: ['1'],
    order: 1,
    isActive: true,
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '2',
    title: 'Memphis Energy',
    subtitle: 'Raw and unfiltered',
    type: 'releases',
    mood: 'Memphis Energy',
    itemIds: ['2'],
    order: 2,
    isActive: true,
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '3',
    title: 'Smooth Vibes',
    subtitle: 'Easy listening',
    type: 'releases',
    mood: 'Smooth Vibes',
    itemIds: ['3'],
    order: 3,
    isActive: true,
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
]

// Helper functions
export function getReleaseById(id: string): Release | undefined {
  return releases.find(r => r.id === id)
}

export function getTracksByReleaseId(releaseId: string): Track[] {
  return tracks.filter(t => t.releaseId === releaseId)
}

export function getVideoById(id: string): Video | undefined {
  return videos.find(v => v.id === id)
}

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find(p => p.slug === slug)
}

export function getFeaturedRelease(): Release | undefined {
  return releases.find(r => r.isFeatured)
}

export function getFeaturedVideo(): Video | undefined {
  return videos.find(v => v.isFeatured)
}

export function getReleasesByMood(mood: string): Release[] {
  return releases.filter(r => r.mood?.includes(mood))
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}
