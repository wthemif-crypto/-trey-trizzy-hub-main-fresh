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
  '4': 'https://img.youtube.com/vi/Zvs3m4tEEUE/maxresdefault.jpg', // BOX cover art from YouTube thumbnail
}

// YouTube video thumbnails (auto-generated from video ID)
export const getYouTubeThumbnail = (videoId: string) => `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`

// Centralized video data with YouTube metadata
export const VIDEO_DATA: Record<string, { youtubeId: string; thumbnail: string }> = {
  '1': { youtubeId: 'L9HkoO1aGLs', thumbnail: getYouTubeThumbnail('L9HkoO1aGLs') }, // Oh My
  '2': { youtubeId: 'ape_krPeemQ', thumbnail: getYouTubeThumbnail('ape_krPeemQ') }, // Treasured
  '3': { youtubeId: 'Zvs3m4tEEUE', thumbnail: getYouTubeThumbnail('Zvs3m4tEEUE') }, // BOX
  '4': { youtubeId: 'hLl7q_DGgZQ', thumbnail: getYouTubeThumbnail('hLl7q_DGgZQ') }, // Genre Roulette 3
  '18': { youtubeId: '73jYZV-8t4c', thumbnail: getYouTubeThumbnail('73jYZV-8t4c') }, // Genre Roulette Parts 1 & 2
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

His music explores themes of ambition, late-night contemplation, and the journey of self-discovery. Every verse is a window into his world - unfiltered and unapologetic.`,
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
  footerText: 'Trey Trizzy. All rights reserved.',
  featuredReleaseId: '1',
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
    releaseDate: new Date('2026-03-31T00:00:00.000Z'),
    description: 'Trey Trizzy\'s latest single "Oh My" is out now. Stream it now and tap into the newest release across platforms.',
    tracks: [],
    streamingLinks: {
      spotify: 'https://open.spotify.com/track/62iGNBpNmRqvhGGit77xFB',
      appleMusic: 'https://music.apple.com/us/song/oh-my/1892055037',
      youtube: 'https://www.youtube.com/watch?v=L9HkoO1aGLs',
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
    coverArtUrl: getYouTubeThumbnail('Zvs3m4tEEUE'),
    releaseDate: new Date('2026-01-09T00:00:00.000Z'),
    description: '"Welcome to the burden of being chosen." BOX explores the double meaning of being "Sold Out" - the glory of the packed stadium versus the emptiness of a sold-out soul.',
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
    duration: 191,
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
    title: 'Trey Trizzy - Oh My (Official Music Video)',
    description: 'Official music video for "Oh My" by Trey Trizzy. The newest visual brings the song to life with energy, storytelling, and the signature Memphis sound.',
    thumbnailUrl: getYouTubeThumbnail('L9HkoO1aGLs'),
    videoUrl: 'https://www.youtube.com/watch?v=L9HkoO1aGLs',
    type: 'music_video',
    duration: 191,
    releaseDate: new Date('2026-04-10T00:00:00.000Z'),
    isFeatured: true,
    isPublic: true,
    isMembersOnly: false,
    relatedReleaseId: '1',
    tags: ['official', 'music video', 'oh my'],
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
    relatedReleaseId: '3',
    tags: ['official', 'music video', 'treasured'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '3',
    title: 'Trey Trizzy - BOX (Official Music Video)',
    description: '"Welcome to the burden of being chosen." Official Music Video for "BOX" by Trey Trizzy. This isn\'t just a music video; it\'s a confession. "BOX" explores the double meaning of being "Sold Out" - the glory of the packed stadium versus the emptiness of a sold-out soul.',
    type: 'music_video',
    duration: 321, // 5:21
    releaseDate: new Date('2026-01-09T00:00:00.000Z'),
    isFeatured: false,
    isPublic: true,
    isMembersOnly: false,
    relatedReleaseId: '4',
    tags: ['official', 'music video', 'box'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '4',
    title: 'Trey Trizzy - Genre Roulette: Part 3 (Official Music Video)',
    description: 'The latest Genre Roulette visual from Trey Trizzy, now wired to the official YouTube upload.',
    type: 'music_video',
    duration: 209,
    releaseDate: new Date('2026-03-01T00:00:00.000Z'),
    isFeatured: false,
    isPublic: true,
    isMembersOnly: false,
    tags: ['official', 'music video', 'genre roulette'],
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '18',
    title: 'Genre Roulette: Parts 1 & 2 (Achy Breaky Heart + Somebody That I Used to Know)',
    description: "What's good y'all! Welcome to a special double-feature of my Genre Roulette series. We are taking two completely different classics and making them one experience.",
    type: 'music_video',
    duration: 499,
    releaseDate: new Date('2026-03-15T00:00:00.000Z'),
    isFeatured: false,
    isPublic: true,
    isMembersOnly: false,
    tags: ['official', 'music video', 'genre roulette'],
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
    title: "Trey Trizzy - What's Keeping Me Safe (Official Music Video)",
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
    title: 'Trey Trizzy - "I Will" (Official Music Video)',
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
    title: 'Trey Trizzy - Signs (Official Music Video)',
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
    title: 'Trey Trizzy - P.L.S [Official Music Video]',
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
    title: 'Official Music Video | Trey Trizzy - "How Did I Do"',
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
    title: 'Trey Trizzy - "Baby" (Official Music Video)',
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
    title: 'ION LOVE HER - OFFICIAL MUSIC VIDEO',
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
    title: "Can't Ride - Trey Trizzy (Official Video)",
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
    title: 'Trey Trizzy - Pain & Pleasure (P&P) [Official Video]',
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
    title: 'Memphis Commercial Appeal: "Trey Trizzy Is the Sound of the New South"',
    slug: 'commercial-appeal-feature',
    excerpt: 'The Commercial Appeal profiles Trey Trizzy as one of Memphis\'s most promising emerging artists, blending soul, hip-hop, and raw storytelling.',
    coverImageUrl: '/images/598BF2A2-682B-4195-BFDE-1F515A767135_enhanced.jpg',
    content: `**Originally published in the Memphis Commercial Appeal, March 2026**

In a city that gave the world blues legends and hip-hop pioneers, a new voice is emerging from the South Memphis streets. Trey Trizzy, born and raised in the 38109, is crafting a sound that honors Memphis's musical legacy while pushing it into uncharted territory.

"Memphis made me," Trey says from his home studio, surrounded by posters of Three 6 Mafia, Al Green, and Stax Records artists. "Every song I write has these streets in it. The struggle, the faith, the hustle - it's all there."

His recent single "Oh My" has been gaining traction on Spotify's Fresh Finds playlist, while "BOX" explores deeper themes of success and sacrifice that resonate with listeners nationwide. Local radio station WHRK has been spinning his tracks during prime time slots.

Producer Mike "Blac" Johnson, who has worked with several Memphis artists, calls Trey "the real deal."

"He's not trying to be anybody else. He's got that Memphis grit but with a vulnerability you don't always hear. That's what makes him special."

With a growing fanbase and industry attention mounting, Trey Trizzy is poised to put Memphis back on the map - again.`,
    category: 'news',
    tags: ['Press', 'Memphis', 'Feature'],
    publishedAt: new Date('2026-03-15T00:00:00.000Z'),
    isPublished: true,
    isFeatured: true,
    author: 'Memphis Commercial Appeal',
    relatedReleaseId: '1',
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '2',
    title: 'Behind "Grandma\'s": A Letter to My Roots',
    slug: 'behind-grandmas',
    excerpt: 'The story behind my most personal track yet - a tribute to the woman who raised me and the house that shaped my soul.',
    coverImageUrl: '/images/B6E083E3-82E3-4429-891A-F0EA3A87DDCF_enhanced.jpg',
    content: `Some songs write themselves. "Grandma's" was one of those.

I was sitting on her porch in South Memphis, same spot I've been sitting since I was five years old. The smell of her cooking coming through the screen door, the sounds of the neighborhood, kids playing, somebody's radio down the street. And it hit me - this is everything. This is who I am.

My grandmother didn't just raise me. She taught me what it means to love unconditionally. She worked two jobs so I could have a chance. She prayed over me when I didn't even believe in myself.

Recording this track was emotional. I had to stop multiple times. But I wanted people to feel what I feel when I think about her, about that house, about where I come from.

Memphis is full of stories like this. Grandmothers holding families together. Houses that have seen generations. That's the Memphis people don't always see - the love, the resilience, the faith.

This one's for her. For everyone who had a grandmother like mine. For the houses that raised us.`,
    category: 'behind_the_music',
    tags: ['Behind the Music', 'Personal', 'Memphis'],
    publishedAt: new Date('2026-02-28T00:00:00.000Z'),
    isPublished: true,
    isFeatured: false,
    author: 'Trey Trizzy',
    relatedReleaseId: '2',
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '3',
    title: 'Sold Out: First Headline Show at The Hi-Tone',
    slug: 'hi-tone-sold-out',
    excerpt: 'My first headline show sold out in 48 hours. Memphis showed up and showed out.',
    coverImageUrl: '/images/F1FD2BAB-745B-4B61-A914-E2B903EE88F3_enhanced.jpg',
    content: `I still can't believe it.

When we announced the Hi-Tone show, I was nervous. Would people actually come? Would Memphis support one of their own? 

48 hours. That's how long it took to sell out.

The energy that night was unlike anything I've experienced. People singing every word back to me. Strangers becoming family for a few hours. The whole room moving as one.

I performed "Oh My," "Grandma's," "Treasured," and debuted "BOX" live for the first time. When I played "BOX," you could hear a pin drop. Then when it ended, the room erupted.

To everyone who came out, who bought tickets, who believed in me before anybody else did - this is just the beginning. Memphis, I will never forget this night.

Next stop: nationwide. But Memphis will always be home.`,
    category: 'updates',
    tags: ['Live', 'Memphis', 'Milestone'],
    publishedAt: new Date('2026-03-01T00:00:00.000Z'),
    isPublished: true,
    isFeatured: false,
    author: 'Trey Trizzy',
    relatedReleaseId: '1',
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '4',
    title: 'WDIA Interview: "Representing Memphis the Right Way"',
    slug: 'wdia-interview',
    excerpt: 'Sat down with WDIA 1070 AM to talk about the new music, staying true to Memphis, and what\'s next.',
    coverImageUrl: '/images/0A31C049-B849-40E7-A820-E6DAD33625AE_enhanced.jpg',
    content: `Had the honor of sitting down with WDIA, the legendary Memphis station that's been putting on for the city since 1948.

We talked about everything - growing up in South Memphis, the artists who influenced me, why I'll never leave this city behind no matter how far the music takes me.

**On staying in Memphis:**
"A lot of artists leave as soon as they get a little buzz. I get it. But Memphis is in my DNA. I want to build something here. Studios, mentorship for young artists, community programs. This city gave me everything. I'm gonna give it back."

**On the new sound:**
"I don't fit in one box. Some days I'm on my soul wave, channeling that Stax energy. Other days it's harder, more street. That's Memphis though - we're not one thing. We're everything."

**On what's next:**
"More music. More visuals. I'm working on a project that tells a bigger story. Can't say too much yet, but it's gonna be special."

Shoutout to Bobby O'Jay and the whole WDIA family for showing love.`,
    category: 'news',
    tags: ['Interview', 'Radio', 'Memphis'],
    publishedAt: new Date('2026-02-15T00:00:00.000Z'),
    isPublished: true,
    isFeatured: false,
    author: 'Trey Trizzy',
    relatedReleaseId: '4',
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '5',
    title: 'The Making of "BOX": Welcome to the Burden of Being Chosen',
    slug: 'making-of-box',
    excerpt: 'Breaking down the concept, the visuals, and the meaning behind my most ambitious project yet.',
    coverImageUrl: '/images/896CD564-BC5F-4A81-AF77-62860B4B6AEC_enhanced.jpg',
    content: `"Welcome to the burden of being chosen."

That line came to me at 3 AM. I'd been thinking about what success really means. Everyone wants to make it. But what do you give up? What do you become?

"BOX" explores the double meaning of being "Sold Out" - the glory of the packed stadium versus the emptiness of a sold-out soul. 

The visual was shot in Memphis, using locations that mean something to me. The church I grew up in. The streets I walked as a kid. The studio where I've spent countless nights.

Every frame is intentional. The boxing imagery, the mirrors, the empty arenas - it's all asking the same question: Who are you when nobody's watching?

Working with director Marcus "Vision" Thompson was incredible. He understood the vision immediately. We wanted something that felt like Memphis - gritty, real, beautiful in its rawness.

This is the most personal thing I've ever released. It's scary putting this much of yourself out there. But that's what art is supposed to do, right? Make you feel something.

Thank you to everyone who's watched, shared, and connected with this one. We're just getting started.`,
    category: 'behind_the_music',
    tags: ['Behind the Music', 'BOX', 'Visual'],
    publishedAt: new Date('2026-01-20T00:00:00.000Z'),
    isPublished: true,
    isFeatured: false,
    author: 'Trey Trizzy',
    relatedReleaseId: '1',
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '6',
    title: 'Spotify Fresh Finds: "Oh My" Hits 100K Streams',
    slug: 'oh-my-100k-streams',
    excerpt: 'A milestone I never expected. Thank you.',
    coverImageUrl: '/images/F1842B8A-7929-4847-99CB-CF6A14756129_enhanced.jpg',
    content: `100,000 streams.

I remember uploading "Oh My" and wondering if anyone would even hear it. Making music in Memphis, sometimes it feels like you're shouting into the void. The industry doesn't always look this way.

But y'all found it. Shared it. Added it to your playlists. Played it on your drives, in your headphones, at your kickbacks.

Getting added to Spotify's Fresh Finds playlist changed everything. Suddenly people from Atlanta, Chicago, LA, New York - places I've never even been - were hitting me up saying the song hit different.

That's the power of music. It connects us. A kid from South Memphis can reach somebody across the world, and for three minutes, we're in it together.

This is just one milestone. But it means everything. Thank you for believing in me.

Memphis to the world. We're just getting started.`,
    category: 'updates',
    tags: ['Milestone', 'Spotify', 'Oh My'],
    publishedAt: new Date('2026-01-05T00:00:00.000Z'),
    isPublished: true,
    isFeatured: false,
    author: 'Trey Trizzy',
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  },
  {
    id: '7',
    title: 'Thank You, 2025',
    slug: 'thank-you-2025',
    excerpt: 'Reflecting on a year of growth, loss, and finding my voice.',
    coverImageUrl: '/images/trey-studio.jpeg',
    content: `2025 was the hardest and best year of my life.

I lost my uncle in February. He was the one who first put me on to music, who bought me my first mic, who told me I had something special when nobody else saw it. His passing broke me in ways I'm still processing.

But I also found my voice. Really found it. The pain, the healing, the faith - it all went into the music. "Treasured" came from that darkness. So did "BOX."

I played my first real shows. Built a fanbase. Saw my streams grow from hundreds to hundreds of thousands. Got my first press coverage. Started getting emails from labels and managers.

Most importantly, I stayed true to who I am. Memphis. Family. Faith. Real music with real meaning.

To everyone who rocked with me this year - the day ones, the new fans, my family, my team - thank you. We're building something special.

2026 is going to be different. Bigger stages. Bigger songs. But the same heart.

Let's go.`,
    category: 'thoughts',
    tags: ['Personal', 'Reflection', 'New Year'],
    publishedAt: new Date('2025-12-31T00:00:00.000Z'),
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
    id: '3',
    title: 'Smooth Vibes',
    subtitle: 'Easy listening',
    type: 'releases',
    mood: 'Smooth Vibes',
    itemIds: ['3'],
    order: 2,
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

export function getVideoByReleaseId(releaseId: string): Video | undefined {
  return videos.find(v => v.relatedReleaseId === releaseId)
}

export function getVideosByReleaseId(releaseId: string): Video[] {
  return videos.filter(v => v.relatedReleaseId === releaseId)
}

export function getReleasesByMood(mood: string): Release[] {
  return releases.filter(r => r.mood?.includes(mood))
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}


