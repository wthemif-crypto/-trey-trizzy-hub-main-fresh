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

// Centralized cover art mapping - single source of truth for all artwork
export const RELEASE_COVER_ART: Record<string, string> = {
  '1': '/images/oh-my-cover.jpeg', // Oh My single cover
  '2': '/images/grandmas-cover.jpeg', // Grandma's single cover
  '3': '/images/releases/treasured.jpeg', // Treasured single cover
}

// YouTube video thumbnails (auto-generated from video ID)
export const getYouTubeThumbnail = (videoId: string) => `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`

// Centralized video data with YouTube metadata
export const VIDEO_DATA: Record<string, { youtubeId: string; thumbnail: string }> = {
  '1': { youtubeId: 'hLl7q_DGgZQ', thumbnail: getYouTubeThumbnail('hLl7q_DGgZQ') }, // Genre Roulette Part 3
  '2': { youtubeId: 'ape_krPeemQ', thumbnail: getYouTubeThumbnail('ape_krPeemQ') }, // Treasured
  '3': { youtubeId: 'Zvs3m4tEEUE', thumbnail: getYouTubeThumbnail('Zvs3m4tEEUE') }, // BOX
  '4': { youtubeId: '73jYZV-8t4c', thumbnail: getYouTubeThumbnail('73jYZV-8t4c') }, // Genre Roulette Parts 1 & 2
  '5': { youtubeId: 'XkeOF0sVQxg', thumbnail: getYouTubeThumbnail('XkeOF0sVQxg') }, // Love's Fragments
  '6': { youtubeId: '3WkR7F_bzYY', thumbnail: getYouTubeThumbnail('3WkR7F_bzYY') }, // What's Keeping Me Safe
  '7': { youtubeId: 'ihV1u6ba9tA', thumbnail: getYouTubeThumbnail('ihV1u6ba9tA') }, // I Will
  '8': { youtubeId: 'VBdHvClXO94', thumbnail: getYouTubeThumbnail('VBdHvClXO94') }, // Signs
  '9': { youtubeId: 'Y7EvDcfe9e0', thumbnail: getYouTubeThumbnail('Y7EvDcfe9e0') }, // P.L.S
  '10': { youtubeId: '-tqpRNSJkg4', thumbnail: getYouTubeThumbnail('-tqpRNSJkg4') }, // PSA
  '11': { youtubeId: '3NlSlAPxQqg', thumbnail: getYouTubeThumbnail('3NlSlAPxQqg') }, // Halloween In The 9-0-1
  '12': { youtubeId: '0NxejXS-yjs', thumbnail: getYouTubeThumbnail('0NxejXS-yjs') }, // How Did I Do
  '13': { youtubeId: '898VQPKfqwo', thumbnail: getYouTubeThumbnail('898VQPKfqwo') }, // Baby
  '14': { youtubeId: '3IN52CVJbN0', thumbnail: getYouTubeThumbnail('3IN52CVJbN0') }, // Ion Love Her
  '15': { youtubeId: 'GgVZWHGCljE', thumbnail: getYouTubeThumbnail('GgVZWHGCljE') }, // Sorry's
  '16': { youtubeId: '1o8EFYSxjbU', thumbnail: getYouTubeThumbnail('1o8EFYSxjbU') }, // Can't Ride
  '17': { youtubeId: '_y86W6zaNoY', thumbnail: getYouTubeThumbnail('_y86W6zaNoY') }, // Pain & Pleasure
}

// Helper to get release cover art
export function getReleaseCoverArt(releaseId: string): string | undefined {
  return RELEASE_COVER_ART[releaseId]
}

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
    id: '1',
    title: 'Oh My',
    type: 'single',
    releaseDate: new Date('2025-04-01T00:00:00.000Z'),
    description: 'Trey Trizzy\'s latest single "Oh My" is out now. Stream it now and tap into the newest release across platforms.',
    tracks: [],
    streamingLinks: {
      spotify: 'https://open.spotify.com/track/62iGNBpNmRqvhGGit77xFB?si=9GQlh9UcTe6KvtuVSyTi7Q',
      appleMusic: 'https://music.apple.com',
      youtube: 'https://www.youtube.com/playlist?list=OLAK5uy_nrUfiHs7QJCUn_uMp99Jb2yY7QDrss_g0',
      amazonMusic: 'https://music.amazon.com/albums/B0GWFPGG9Y',
      bandlab: 'https://www.bandlab.com/post/9763f3cb1b3b435b817d6270108998f2_1f3267cb97494fd9b55d29bb5f1d0d88',
    },
    isFeatured: true,
    isPublic: true,
    mood: ['New', 'Single', 'Out Now'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '2',
    title: "Grandma's",
    type: 'single',
    releaseDate: new Date('2024-08-01T00:00:00.000Z'),
    description: 'A heartfelt tribute to family and roots.',
    tracks: [],
    streamingLinks: {
      spotify: 'https://open.spotify.com/album/0NdCRA8REi3lrIPPDC60N2?si=bFnzLtwPSoWcHJiRLl2fxw',
      appleMusic: 'https://music.apple.com/us/album/grandmas/1885573674?i=1885573675',
      youtube: 'https://youtube.com/playlist?list=OLAK5uy_kevX2Z_bTx5qo5L-oDwTdMchAYVmLTZmI&si=YmbIWXGywosmfYW2',
      amazonMusic: 'https://music.amazon.com/albums/B0GSGKL478?ref=dm_sh_iiXolmQlnYGgjSLVcBO1FlKFb',
    },
    isFeatured: false,
    isPublic: true,
    mood: ['Soulful', 'Family'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '3',
    title: 'Treasured',
    type: 'single',
    releaseDate: new Date('2026-02-02T00:00:00.000Z'),
    description: 'Real love is staying down until you both come up. "Treasured" is dedicated to the day ones who saw the vision before the diamonds.',
    tracks: [],
    streamingLinks: {
      spotify: 'https://open.spotify.com/artist/4tb0LivtE8bhyWV0eBkaiq',
      appleMusic: 'https://music.apple.com/us/album/treasured-single/1872964448',
      youtube: 'https://www.youtube.com/watch?v=ape_krPeemQ',
      youtubeMusic: 'https://m.youtube.com/playlist?list=OLAK5uy_nRDTK8dKjC8bCE2uVBBuTzymqSg0PKQaE',
      amazonMusic: 'https://www.amazon.com/Treasured-Trey-Trizzy/dp/B0GK7HZY5L',
    },
    isFeatured: false,
    isPublic: true,
    mood: ['Smooth Vibes'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '4',
    title: 'BOX',
    type: 'single',
    coverArt: getYouTubeThumbnail('Zvs3m4tEEUE'),
    releaseDate: new Date('2026-01-09T00:00:00.000Z'),
    description: '"Welcome to the burden of being chosen." BOX explores the double meaning of being "Sold Out"—the glory of the packed stadium versus the emptiness of a sold-out soul.',
    tracks: [],
    streamingLinks: {
      spotify: 'https://open.spotify.com/artist/4tb0LivtE8bhyWV0eBkaiq',
      youtube: 'https://www.youtube.com/watch?v=Zvs3m4tEEUE',
    },
    isFeatured: false,
    isPublic: true,
    mood: ['Introspective', 'Deep'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
]

// Audio URLs mapping - Blob storage URLs for member playback
export const TRACK_AUDIO_URLS: Record<string, string> = {
  '6': 'https://y0cupe8xiplysik6.public.blob.vercel-storage.com/OhMy.m4a',
  '4': 'https://y0cupe8xiplysik6.public.blob.vercel-storage.com/Grandmas.m4a',
  '5': 'https://y0cupe8xiplysik6.public.blob.vercel-storage.com/Treasured.m4a',
  '7': 'https://y0cupe8xiplysik6.public.blob.vercel-storage.com/Box.m4a',
}

// Helper to get track audio URL
export function getTrackAudioUrl(trackId: string): string | undefined {
  return TRACK_AUDIO_URLS[trackId]
}

// Sample tracks - each release now has a single track matching the title
export const tracks: Track[] = [
  // Oh My release tracks
  {
    id: '6',
    title: 'Oh My',
    duration: 195,
    trackNumber: 1,
    isExplicit: false,
    releaseId: '1',
    isPublic: true,
    isMembersOnly: false,
  },
  // Grandma's release track
  {
    id: '4',
    title: "Grandma's",
    duration: 210,
    trackNumber: 1,
    isExplicit: false,
    releaseId: '2',
    isPublic: true,
    isMembersOnly: false,
  },
  // Treasured release track
  {
    id: '5',
    title: 'Treasured',
    duration: 258,
    trackNumber: 1,
    isExplicit: false,
    releaseId: '3',
    isPublic: true,
    isMembersOnly: false,
  },
  // BOX release track
  {
    id: '7',
    title: 'BOX',
    duration: 321,
    trackNumber: 1,
    isExplicit: false,
    releaseId: '4',
    isPublic: true,
    isMembersOnly: false,
  },
]

// Sample videos - Updated with actual YouTube content
export const videos: Video[] = [
  {
    id: '1',
    title: 'Trey Trizzy - Genre Roulette: Part 3 (Official Music Video)',
    description: 'Part 3 is officially out and we took it to a whole new level. Watch the whole way through—who do y\'all think is waiting for me in the parking lot at the end? We really poured everything into this visual. We went from a house party straight into a whole movie with the choreography and the global vibes.',
    type: 'music_video',
    duration: 209, // 3:29
    releaseDate: new Date('2026-03-22T00:00:00.000Z'),
    isFeatured: true,
    isPublic: true,
    isMembersOnly: false,
    tags: ['official', 'music video', 'genre roulette'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '2',
    title: 'Trey Trizzy - Treasured (Official Music Video)',
    description: 'The official music video for "Treasured" by Trey Trizzy. Real love is staying down until you both come up. We went from the bus stop in the rain to flying private, but the feeling never changed. This visual is dedicated to the day ones who saw the vision before the diamonds.',
    type: 'music_video',
    duration: 258, // 4:18
    releaseDate: new Date('2026-02-02T00:00:00.000Z'),
    isFeatured: false,
    isPublic: true,
    isMembersOnly: false,
    tags: ['official', 'music video', 'treasured'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '3',
    title: 'Trey Trizzy - BOX (Official Music Video)',
    description: '"Welcome to the burden of being chosen." Official Music Video for "BOX" by Trey Trizzy. This isn\'t just a music video; it\'s a confession. "BOX" explores the double meaning of being "Sold Out"—the glory of the packed stadium versus the emptiness of a sold-out soul.',
    type: 'music_video',
    duration: 321, // 5:21
    releaseDate: new Date('2026-01-09T00:00:00.000Z'),
    isFeatured: false,
    isPublic: true,
    isMembersOnly: false,
    tags: ['official', 'music video', 'box'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '4',
    title: 'Trey Trizzy - Genre Roulette: Parts 1 & 2 (Achy Breaky Heart + Somebody That I Used to Know)',
    description: 'Watch Trey Trizzy take on the Genre Roulette challenge, putting his own spin on classic hits "Achy Breaky Heart" and "Somebody That I Used to Know." Two iconic songs, reimagined with that Trey Trizzy flavor.',
    type: 'music_video',
    duration: 245,
    releaseDate: new Date('2026-03-01T00:00:00.000Z'),
    isFeatured: false,
    isPublic: true,
    isMembersOnly: false,
    tags: ['official', 'music video', 'genre roulette', 'cover'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '5',
    title: "Trey Trizzy - Love's Fragments (Official Music Video)",
    description: 'Official music video for "Love\'s Fragments" by Trey Trizzy. A visual journey through the pieces of love we carry with us.',
    type: 'music_video',
    duration: 240,
    releaseDate: new Date('2024-06-15T00:00:00.000Z'),
    isFeatured: false,
    isPublic: true,
    isMembersOnly: false,
    tags: ['official', 'music video'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '6',
    title: "Trey Trizzy – What's Keeping Me Safe (Official Music Video)",
    description: 'Official music video for "What\'s Keeping Me Safe" by Trey Trizzy. Finding strength in the storm.',
    type: 'music_video',
    duration: 225,
    releaseDate: new Date('2024-05-20T00:00:00.000Z'),
    isFeatured: false,
    isPublic: true,
    isMembersOnly: false,
    tags: ['official', 'music video'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '7',
    title: 'Trey Trizzy – "I Will" (Official Music Video)',
    description: 'Official music video for "I Will" by Trey Trizzy. A promise set to melody.',
    type: 'music_video',
    duration: 210,
    releaseDate: new Date('2024-04-10T00:00:00.000Z'),
    isFeatured: false,
    isPublic: true,
    isMembersOnly: false,
    tags: ['official', 'music video'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '8',
    title: 'Trey Trizzy – Signs (Official Music Video)',
    description: 'Official music video for "Signs" by Trey Trizzy. The universe speaks if you listen.',
    type: 'music_video',
    duration: 215,
    releaseDate: new Date('2024-03-15T00:00:00.000Z'),
    isFeatured: false,
    isPublic: true,
    isMembersOnly: false,
    tags: ['official', 'music video'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '9',
    title: 'Trey Trizzy – P.L.S [Official Music Video]',
    description: 'Official music video for "P.L.S" by Trey Trizzy.',
    type: 'music_video',
    duration: 200,
    releaseDate: new Date('2024-02-28T00:00:00.000Z'),
    isFeatured: false,
    isPublic: true,
    isMembersOnly: false,
    tags: ['official', 'music video'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '10',
    title: 'Trey Trizzy - PSA (Official Music Video)',
    description: 'Official music video for "PSA" by Trey Trizzy. A public service announcement you need to hear.',
    type: 'music_video',
    duration: 195,
    releaseDate: new Date('2024-02-01T00:00:00.000Z'),
    isFeatured: false,
    isPublic: true,
    isMembersOnly: false,
    tags: ['official', 'music video'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '11',
    title: 'Trey Trizzy - Halloween In The 9-0-1 (Official Music Video)',
    description: 'Official music video for "Halloween In The 9-0-1" by Trey Trizzy. Memphis Halloween vibes.',
    type: 'music_video',
    duration: 230,
    releaseDate: new Date('2023-10-31T00:00:00.000Z'),
    isFeatured: false,
    isPublic: true,
    isMembersOnly: false,
    tags: ['official', 'music video', 'halloween', 'memphis'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '12',
    title: 'Official Music Video | Trey Trizzy – "How Did I Do"',
    description: 'Official music video for "How Did I Do" by Trey Trizzy. Reflecting on the journey.',
    type: 'music_video',
    duration: 220,
    releaseDate: new Date('2023-09-15T00:00:00.000Z'),
    isFeatured: false,
    isPublic: true,
    isMembersOnly: false,
    tags: ['official', 'music video'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '13',
    title: 'Trey Trizzy – "Baby" (Official Music Video)',
    description: 'Official music video for "Baby" by Trey Trizzy.',
    type: 'music_video',
    duration: 205,
    releaseDate: new Date('2023-08-01T00:00:00.000Z'),
    isFeatured: false,
    isPublic: true,
    isMembersOnly: false,
    tags: ['official', 'music video'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '14',
    title: 'ION LOVE HER – OFFICIAL MUSIC VIDEO',
    description: 'Official music video for "Ion Love Her" by Trey Trizzy.',
    type: 'music_video',
    duration: 210,
    releaseDate: new Date('2023-07-01T00:00:00.000Z'),
    isFeatured: false,
    isPublic: true,
    isMembersOnly: false,
    tags: ['official', 'music video'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '15',
    title: '"SORRY\'S" - Official Music Video | Trey Trizzy',
    description: 'Official music video for "Sorry\'s" by Trey Trizzy.',
    type: 'music_video',
    duration: 215,
    releaseDate: new Date('2023-06-01T00:00:00.000Z'),
    isFeatured: false,
    isPublic: true,
    isMembersOnly: false,
    tags: ['official', 'music video'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '16',
    title: "Can't Ride – Trey Trizzy (Official Video)",
    description: 'Official music video for "Can\'t Ride" by Trey Trizzy.',
    type: 'music_video',
    duration: 200,
    releaseDate: new Date('2023-05-01T00:00:00.000Z'),
    isFeatured: false,
    isPublic: true,
    isMembersOnly: false,
    tags: ['official', 'music video'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '17',
    title: 'Trey Trizzy – Pain & Pleasure (P&P) [Official Video]',
    description: 'Official music video for "Pain & Pleasure" by Trey Trizzy. Two sides of the same coin.',
    type: 'music_video',
    duration: 235,
    releaseDate: new Date('2023-04-01T00:00:00.000Z'),
    isFeatured: false,
    isPublic: true,
    isMembersOnly: false,
    tags: ['official', 'music video'],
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
    title: "Grandma's",
    subtitle: 'Family and roots',
    type: 'releases',
    mood: 'Soulful',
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
