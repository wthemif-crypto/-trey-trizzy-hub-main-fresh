// Trey Trizzy - Artist Hub Data Models
// These types define the content structure for the entire platform
// Ready for CMS integration (Sanity, Contentful, etc.) or database storage

export interface Artist {
  id: string
  name: string
  stageName: string
  bio: string
  shortBio: string
  location: string
  genres: string[]
  imageUrl?: string // Connect to Vercel Blob
  coverImageUrl?: string
  socialLinks: SocialLinks
  pressKit?: PressKit
  createdAt: Date
  updatedAt: Date
}

export interface SocialLinks {
  spotify?: string
  appleMusic?: string
  soundcloud?: string
  youtube?: string
  instagram?: string
  twitter?: string
  tiktok?: string
  facebook?: string
  snapchat?: string
  website?: string
}

export interface PressKit {
  bio: string
  highResPhotos: string[]
  logoUrl?: string
  technicalRider?: string
  pressQuotes: PressQuote[]
}

export interface PressQuote {
  quote: string
  source: string
  url?: string
}

export interface Release {
  id: string
  title: string
  type: 'single' | 'ep' | 'album' | 'mixtape'
  releaseDate: Date
  coverArtUrl?: string // Connect to Vercel Blob
  description?: string
  tracks: Track[]
  streamingLinks: StreamingLinks
  isFeatured: boolean
  isPublic: boolean
  mood?: string[]
  createdAt: Date
  updatedAt: Date
}

export interface Track {
  id: string
  title: string
  duration: number // in seconds
  trackNumber: number
  audioUrl?: string // Connect to Vercel Blob for previews
  previewUrl?: string
  lyrics?: string
  isExplicit: boolean
  releaseId: string
  isPublic: boolean
  isMembersOnly: boolean
}

export interface StreamingLinks {
  spotify?: string
  appleMusic?: string
  soundcloud?: string
  youtube?: string
  youtubeMusic?: string
  tidal?: string
  amazonMusic?: string
  bandlab?: string
}

export interface Video {
  id: string
  title: string
  description?: string
  thumbnailUrl?: string // Connect to Vercel Blob
  videoUrl?: string // Connect to Mux for playback
  publishedLabel?: string
  muxPlaybackId?: string // Mux integration
  muxAssetId?: string
  type: 'music_video' | 'promo' | 'behind_the_scenes' | 'visualizer' | 'interview' | 'live'
  duration: number // in seconds
  releaseDate: Date
  isFeatured: boolean
  isPublic: boolean
  isMembersOnly: boolean
  relatedReleaseId?: string
  tags: string[]
  createdAt: Date
  updatedAt: Date
}

export interface Post {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string // Markdown or rich text
  coverImageUrl?: string // Connect to Vercel Blob
  category: 'news' | 'lyrics' | 'updates' | 'thoughts' | 'behind_the_music'
  articleType?: 'release_story' | 'artist_editorial' | 'discovery'
  seoTitle?: string
  seoDescription?: string
  intro?: string
  discoveryTopic?: string
  internalLinks?: {
    label: string
    title: string
    description: string
    href: string
  }[]
  tags: string[]
  publishedAt: Date
  isPublished: boolean
  isFeatured: boolean
  author: string
  relatedReleaseId?: string
  relatedVideoId?: string
  createdAt: Date
  updatedAt: Date
}

export interface GalleryItem {
  id: string
  title: string
  description?: string
  imageUrl: string
  category: 'campaign' | 'press' | 'studio' | 'artwork'
  badge?: string
  featured?: boolean
  relatedHref?: string
  publishedAt?: Date
}

export interface GalleryItem {
  id: string
  title: string
  description?: string
  imageUrl: string
  category: 'campaign' | 'press' | 'studio' | 'artwork'
  badge?: string
  featured?: boolean
  relatedHref?: string
  publishedAt?: Date
}

export interface Playlist {
  id: string
  title: string
  description?: string
  coverArtUrl?: string
  trackIds: string[]
  isPublic: boolean
  isCurated: boolean // Created by artist vs auto-generated
  mood?: string
  createdAt: Date
  updatedAt: Date
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  compareAtPrice?: number
  images: string[] // Connect to Vercel Blob
  category: 'apparel' | 'accessories' | 'music' | 'bundles' | 'limited'
  variants?: ProductVariant[]
  isAvailable: boolean
  isFeatured: boolean
  stock?: number
  createdAt: Date
  updatedAt: Date
}

export interface ProductVariant {
  id: string
  name: string
  price?: number
  stock?: number
  attributes: Record<string, string> // e.g., { size: 'L', color: 'Black' }
}

export interface FanUser {
  id: string
  email: string
  displayName?: string
  avatarUrl?: string
  membershipTier: 'free' | 'supporter' | 'day_one'
  favorites: {
    releaseIds: string[]
    trackIds: string[]
    videoIds: string[]
  }
  watchLater: string[] // Video IDs
  createdAt: Date
  updatedAt: Date
}

export interface FeaturedShelf {
  id: string
  title: string
  subtitle?: string
  type: 'releases' | 'videos' | 'tracks' | 'mixed'
  mood?: string // e.g., "Late Night", "Memphis Energy"
  itemIds: string[]
  order: number
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface SiteSettings {
  artistName: string
  tagline: string
  heroHeadline: string
  heroSubheadline?: string
  featuredReleaseId?: string
  featuredVideoId?: string
  newsletterHeadline: string
  newsletterDescription: string
  footerText: string
  maintenanceMode: boolean
  socialLinks: SocialLinks
  seoTitle: string
  seoDescription: string
  seoImageUrl?: string
}

// Player state types
export interface PlayerState {
  currentTrack: Track | null
  currentRelease: Release | null
  queue: Track[]
  isPlaying: boolean
  volume: number
  isMuted: boolean
  isShuffled: boolean
  repeatMode: 'off' | 'all' | 'one'
  currentTime: number
  duration: number
}

// API Response types
export interface ApiResponse<T> {
  data: T | null
  error: string | null
  success: boolean
}

// Navigation types
export interface NavItem {
  label: string
  href: string
  icon?: string
  isActive?: boolean
}

// Content shelf for homepage
export interface ContentShelf {
  id: string
  title: string
  subtitle?: string
  mood?: string
  items: (Release | Video | Track)[]
  type: 'horizontal' | 'grid' | 'featured'
}
