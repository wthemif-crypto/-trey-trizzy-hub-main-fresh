import type { Release, StreamingLinks } from '@/types'
import { getTrackAudioUrl, RELEASE_COVER_ART } from '@/lib/data'
import { TREY_TRIZZY_STREAMING_PROFILES } from '@/lib/official-links'
import { getDecayedEngagementScore, type ReleaseEngagementMap } from '@/lib/engagement-data'
import { getPersistedReleaseEngagement } from '@/lib/engagement-store'

export type ListenCatalogPlatformLinks = StreamingLinks & {
  website?: string
}

export interface ListenCatalogEntry {
  id: string
  title: string
  type: Release['type']
  coverArtUrl?: string
  description?: string
  releaseLabel: string
  sortDate: string
  routeHref?: string
  localReleaseId?: string
  supportsLocalPlayback: boolean
  streamingLinks: ListenCatalogPlatformLinks
  trackCount?: number
  runtimeSeconds?: number
  isFeatured?: boolean
}

type StreamingCatalogSeed = Omit<
  ListenCatalogEntry,
  'routeHref' | 'localReleaseId' | 'supportsLocalPlayback' | 'trackCount' | 'runtimeSeconds' | 'isFeatured'
> & {
  titleMatch?: string[]
}

function normalizeTitle(value: string) {
  return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, ' ')
}

function resolveAppleArtwork(url: string) {
  if (url.includes('{w}') || url.includes('{h}') || url.includes('{f}') || url.includes('{c}')) {
    return url
      .replace('{w}', '1200')
      .replace('{h}', '1200')
      .replace('{c}', 'bb')
      .replace('{f}', 'jpg')
  }

  return url
    .replace(/\/(?:48|96)x(?:48|96)bb\.webp$/i, '/1200x1200bb.jpg')
    .replace(/\/(?:48|96)x(?:48|96)bb-60\.jpg$/i, '/1200x1200bb.jpg')
    .replace(/\/1200x630wp-60\.jpg$/i, '/1200x1200bb.jpg')
    .replace(/\/1200x630bb\.jpg$/i, '/1200x1200bb.jpg')
}

function createStreamingLinks(
  overrides: Partial<ListenCatalogPlatformLinks> = {},
): ListenCatalogPlatformLinks {
  return {
    website: TREY_TRIZZY_STREAMING_PROFILES.website,
    spotify: TREY_TRIZZY_STREAMING_PROFILES.spotify,
    appleMusic: TREY_TRIZZY_STREAMING_PROFILES.appleMusic,
    amazonMusic: TREY_TRIZZY_STREAMING_PROFILES.amazonMusic,
    tidal: TREY_TRIZZY_STREAMING_PROFILES.tidal,
    youtube: TREY_TRIZZY_STREAMING_PROFILES.youtube,
    youtubeMusic: TREY_TRIZZY_STREAMING_PROFILES.youtubeMusic,
    bandlab: TREY_TRIZZY_STREAMING_PROFILES.bandlab,
    ...overrides,
  }
}

const STREAMING_CATALOG_SEEDS: StreamingCatalogSeed[] = [
  {
    id: 'stream-oh-my',
    title: 'Oh My',
    type: 'single',
    coverArtUrl: resolveAppleArtwork(
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/46/6f/d4/466fd4a9-01ae-a256-3bb6-1d5e934f98e1/686704836376.png/1200x630wp-60.jpg',
    ),
    releaseLabel: 'Mar 31, 2026',
    sortDate: '2026-03-31',
    streamingLinks: createStreamingLinks({
      appleMusic: 'https://music.apple.com/us/album/oh-my-single/1892055034',
    }),
    description: 'Current campaign single.',
  },
  {
    id: 'stream-my-heart',
    title: 'My Heart',
    type: 'single',
    coverArtUrl: resolveAppleArtwork(
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/19/68/0d/19680d27-1b68-04dd-ccf3-1f25c7626c79/686704800025.png/96x96bb.webp',
    ),
    releaseLabel: '2026 release',
    sortDate: '2026-03-15',
    streamingLinks: createStreamingLinks(),
  },
  {
    id: 'stream-grandmas',
    title: "Grandma's",
    type: 'single',
    coverArtUrl: resolveAppleArtwork(
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/4e/bc/7c/4ebc7c97-53d3-d648-4b1f-86799079c1f9/686704789320.png/{w}x{h}bb.{f}',
    ),
    releaseLabel: '2026 release',
    sortDate: '2026-03-11',
    streamingLinks: createStreamingLinks({
      appleMusic: 'https://music.apple.com/us/album/grandmas-single/1885573674',
    }),
  },
  {
    id: 'stream-take-two',
    title: 'Take Two',
    type: 'single',
    coverArtUrl: resolveAppleArtwork(
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/a9/b3/27/a9b32727-c663-4bff-169f-37f113e17b4f/686704758388.png/1200x630bb.jpg',
    ),
    releaseLabel: '2026 release',
    sortDate: '2026-02-18',
    streamingLinks: createStreamingLinks({
      appleMusic: 'https://music.apple.com/us/album/take-two-single/1881968317',
    }),
  },
  {
    id: 'stream-treasured',
    title: 'Treasured',
    type: 'single',
    coverArtUrl: resolveAppleArtwork(
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/06/b2/9f/06b29f9c-9e75-6ff7-a6bf-01dd59ba3e5a/019119364798.png/1200x630bb.jpg',
    ),
    releaseLabel: 'Jan 25, 2026',
    sortDate: '2026-01-25',
    streamingLinks: createStreamingLinks({
      appleMusic: 'https://music.apple.com/us/album/treasured-single/1872964448',
    }),
  },
  {
    id: 'stream-box',
    title: 'BOX',
    type: 'single',
    coverArtUrl: resolveAppleArtwork(
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/36/35/90/36359067-2965-c687-9770-64850d27ad58/696317901125.png/1200x630wp-60.jpg',
    ),
    releaseLabel: 'Jan 2026',
    sortDate: '2026-01-06',
    streamingLinks: createStreamingLinks({
      appleMusic: 'https://music.apple.com/us/album/box-single/1868404683',
    }),
  },
  {
    id: 'stream-new-year-new-me',
    title: 'New Year New Me',
    type: 'single',
    coverArtUrl: resolveAppleArtwork(
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ea/12/07/ea1207cd-9e74-8675-9aaf-e1b729d9440f/696317853806.png/1200x630wp-60.jpg',
    ),
    releaseLabel: 'Jan 1, 2026',
    sortDate: '2026-01-01',
    streamingLinks: createStreamingLinks({
      appleMusic: 'https://music.apple.com/us/album/new-year-new-me-single/1863711323',
    }),
  },
  {
    id: 'stream-when-christmas-was-home',
    title: 'When Christmas Was Home',
    type: 'single',
    coverArtUrl: resolveAppleArtwork(
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d6/10/9d/d6109d9e-9149-0ca4-612d-d58838f6b64e/696317859099.png/1200x630wp-60.jpg',
    ),
    releaseLabel: 'Dec 19, 2025',
    sortDate: '2025-12-19',
    streamingLinks: createStreamingLinks({
      appleMusic: 'https://music.apple.com/us/album/when-christmas-was-home-single/1863976411',
    }),
  },
  {
    id: 'stream-belong-to',
    title: 'Belong To',
    type: 'single',
    coverArtUrl: resolveAppleArtwork(
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c6/1b/a3/c61ba3b5-f3b0-9ba6-8313-b569823cdc4e/037635795469.png/96x96bb.webp',
    ),
    releaseLabel: 'Dec 16, 2025',
    sortDate: '2025-12-16',
    streamingLinks: createStreamingLinks({
      appleMusic: 'https://music.apple.com/us/album/belong-to-single/1862800709',
    }),
  },
  {
    id: 'stream-all-aboard',
    title: 'All Aboard',
    type: 'single',
    coverArtUrl: resolveAppleArtwork(
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c4/0c/87/c40c87c8-a98b-32ad-0b92-2aac1970f322/037635730415.png/{w}x{h}{c}.{f}',
    ),
    releaseLabel: 'Nov 25, 2025',
    sortDate: '2025-11-25',
    streamingLinks: createStreamingLinks({
      appleMusic: 'https://music.apple.com/us/album/all-aboard-single/1856973212',
    }),
  },
  {
    id: 'stream-somethings-gotta-give',
    title: "Something's Gotta Give",
    type: 'single',
    coverArtUrl: resolveAppleArtwork(
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/76/e9/78/76e97803-75af-a615-aba6-d013105a9e77/037635730408.png/{w}x{h}{c}.{f}',
    ),
    releaseLabel: 'Nov 25, 2025',
    sortDate: '2025-11-25',
    streamingLinks: createStreamingLinks({
      appleMusic: 'https://music.apple.com/us/album/somethings-gotta-give-single/1856972433',
    }),
  },
  {
    id: 'stream-show-up',
    title: 'Show Up',
    type: 'single',
    coverArtUrl: resolveAppleArtwork(
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/31/9d/ed/319dedaf-b85a-ce3e-c8b5-70cf5947a352/037635722694.png/{w}x{h}{c}.{f}',
    ),
    releaseLabel: 'Nov 23, 2025',
    sortDate: '2025-11-23',
    streamingLinks: createStreamingLinks({
      appleMusic: 'https://music.apple.com/us/album/show-up-single/1856377899',
    }),
  },
  {
    id: 'stream-w-4-u',
    title: 'W 4 U',
    type: 'single',
    coverArtUrl: resolveAppleArtwork(
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/09/f1/5f/09f15f62-57bd-bc85-3a35-ad0a0fbf53b4/037635715894.png/{w}x{h}{c}.{f}',
    ),
    releaseLabel: 'Nov 21, 2025',
    sortDate: '2025-11-21',
    streamingLinks: createStreamingLinks({
      appleMusic: 'https://music.apple.com/us/album/w-4-u-single/1856040043',
    }),
  },
  {
    id: 'stream-bargain',
    title: 'Bargain',
    type: 'single',
    coverArtUrl: resolveAppleArtwork(
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/96/f5/af/96f5af43-d793-5adc-31eb-c3eb64cdeb8f/609921894370.png/{w}x{h}{c}.{f}',
    ),
    releaseLabel: '2025 release',
    sortDate: '2025-11-20',
    streamingLinks: createStreamingLinks({
      appleMusic: 'https://music.apple.com/us/artist/trey-trizzy/1791117518',
    }),
  },
  {
    id: 'stream-psa',
    title: 'PSA',
    type: 'single',
    coverArtUrl: resolveAppleArtwork(
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/11/67/06/116706a7-8fc9-1830-0eaa-99d55c8956a9/609921843569.png/{w}x{h}{c}.{f}',
    ),
    releaseLabel: '2025 release',
    sortDate: '2025-11-10',
    streamingLinks: createStreamingLinks({
      appleMusic: 'https://music.apple.com/us/artist/trey-trizzy/1791117518',
    }),
  },
  {
    id: 'stream-loves-fragments',
    title: "Love's Fragments",
    type: 'single',
    coverArtUrl: resolveAppleArtwork(
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/5f/35/73/5f357392-d696-70bf-fff6-3dbc243308ac/609921835670.png/{w}x{h}{c}.{f}',
    ),
    releaseLabel: 'Oct 23, 2025',
    sortDate: '2025-10-23',
    streamingLinks: createStreamingLinks({
      appleMusic: 'https://music.apple.com/us/song/1849148982',
    }),
  },
  {
    id: 'stream-baby-skins',
    title: 'Baby (Skins)',
    type: 'ep',
    coverArtUrl: resolveAppleArtwork(
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d0/c0/c2/d0c0c22d-1f2b-cc5c-98fe-9f197bf0a0e9/609921820096.png/{w}x{h}{c}.{f}',
    ),
    releaseLabel: 'Oct 17, 2025',
    sortDate: '2025-10-17',
    streamingLinks: createStreamingLinks({
      appleMusic: 'https://music.apple.com/us/song/1847892752',
    }),
  },
  {
    id: 'stream-cant-ride',
    title: "Can't Ride",
    type: 'single',
    coverArtUrl: resolveAppleArtwork(
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/39/1e/83/391e8389-badd-17e5-9ebf-c8ed7c7b8464/749775737505.png/1200x630bb.jpg',
    ),
    releaseLabel: '2025 single',
    sortDate: '2025-09-01',
    streamingLinks: createStreamingLinks({
      appleMusic: 'https://music.apple.com/us/album/cant-ride-single/1831515349',
    }),
  },
  {
    id: 'stream-nature-nurture',
    title: 'Nature / Nurture',
    type: 'single',
    coverArtUrl: resolveAppleArtwork(
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/4b/25/4f/4b254f60-18f3-968b-976e-80fe0a62033f/089795987062.png/1200x630bb.jpg',
    ),
    releaseLabel: '2025 single',
    sortDate: '2025-08-01',
    streamingLinks: createStreamingLinks({
      appleMusic: 'https://music.apple.com/us/album/nature-nurture-single/1826774631',
    }),
  },
  {
    id: 'stream-the-gen',
    title: 'The Gen',
    type: 'single',
    coverArtUrl: resolveAppleArtwork(
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c5/c2/c2/c5c2c22e-5931-32db-9dbd-bab10ba0e692/749775759170.png/1200x630bb.jpg',
    ),
    releaseLabel: '2025 single',
    sortDate: '2025-07-15',
    streamingLinks: createStreamingLinks({
      appleMusic: 'https://music.apple.com/us/album/the-gen-single/1833503866',
    }),
  },
  {
    id: 'stream-ion-need',
    title: 'Ion Need',
    type: 'single',
    coverArtUrl: resolveAppleArtwork(
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/6c/0e/44/6c0e44f1-e7e3-c5f4-2785-d137d7dfb82c/089795960553.png/1200x630bb.jpg',
    ),
    releaseLabel: '2025 single',
    sortDate: '2025-06-15',
    streamingLinks: createStreamingLinks({
      appleMusic: 'https://music.apple.com/us/album/ion-need-single/1824000172',
    }),
  },
  {
    id: 'stream-runnin',
    title: "Runnin'",
    type: 'single',
    coverArtUrl: resolveAppleArtwork(
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/3c/b4/05/3cb40532-e287-bd50-0e8e-8c69076e5bd9/089795906643.png/1200x630bb.jpg',
    ),
    releaseLabel: '2025 single',
    sortDate: '2025-06-01',
    streamingLinks: createStreamingLinks({
      appleMusic: 'https://music.apple.com/us/album/runnin-single/1818418407',
    }),
  },
  {
    id: 'stream-sorrys',
    title: "Sorry's",
    type: 'single',
    coverArtUrl: resolveAppleArtwork(
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/9c/a5/a8/9ca5a859-07fd-7087-c8cd-63ac490ec745/089795990925.png/1200x630bb.jpg',
    ),
    releaseLabel: '2025 single',
    sortDate: '2025-05-15',
    streamingLinks: createStreamingLinks({
      appleMusic: 'https://music.apple.com/us/album/sorrys-single/1827093613',
    }),
  },
  {
    id: 'stream-cant-wait',
    title: "Can't Wait",
    type: 'single',
    coverArtUrl: resolveAppleArtwork(
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/1b/56/aa/1b56aae3-5ca7-427a-b412-0dcdba5e431f/635083717837.png/1200x630bb.jpg',
    ),
    releaseLabel: '2025 single',
    sortDate: '2025-04-01',
    streamingLinks: createStreamingLinks({
      appleMusic: 'https://music.apple.com/us/album/cant-wait-single/1795621246',
    }),
  },
  {
    id: 'stream-my-religion',
    title: 'My Religion',
    type: 'single',
    coverArtUrl: resolveAppleArtwork(
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/25/ef/26/25ef26f6-8739-de88-3254-63d6b26e1f5e/092733899518.png/1200x630bb.jpg',
    ),
    releaseLabel: '2025 single',
    sortDate: '2025-03-15',
    streamingLinks: createStreamingLinks({
      appleMusic: 'https://music.apple.com/us/album/my-religion-single/1845969530',
    }),
  },
  {
    id: 'stream-give-up',
    title: 'Give Up',
    type: 'single',
    coverArtUrl: resolveAppleArtwork(
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/cb/56/ed/cb56edf4-dffb-a01b-3417-694867e04db8/635083682913.png/1200x630bb.jpg',
    ),
    releaseLabel: '2025 single',
    sortDate: '2025-02-15',
    streamingLinks: createStreamingLinks({
      appleMusic: 'https://music.apple.com/us/album/give-up-single/1791117818',
    }),
  },
  {
    id: 'stream-digity',
    title: 'Digity',
    type: 'single',
    coverArtUrl: resolveAppleArtwork(
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/8c/07/05/8c070593-4f80-a3ac-6471-fb8f2f720f6c/635083700099.png/1200x630bb.jpg',
    ),
    releaseLabel: '2025 single',
    sortDate: '2025-02-01',
    streamingLinks: createStreamingLinks({
      appleMusic: 'https://music.apple.com/us/album/digity-single/1793624860',
    }),
  },
  {
    id: 'stream-undiagnosed',
    title: 'UNDIAGNOSED',
    type: 'album',
    coverArtUrl: resolveAppleArtwork(
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ae/fa/d6/aefad6ad-c39b-decb-389a-9b216fd3179a/000736048994.png/486x486bb.png',
    ),
    releaseLabel: '2025 album',
    sortDate: '2025-01-15',
    streamingLinks: createStreamingLinks({
      appleMusic: 'https://music.apple.com/us/album/undiagnosed/1811225246',
    }),
  },
]

function mergeStreamingLinks(
  primary: ListenCatalogPlatformLinks,
  secondary: Partial<ListenCatalogPlatformLinks>,
): ListenCatalogPlatformLinks {
  return {
    ...primary,
    ...secondary,
  }
}

/**
 * Determine the priority tier for a catalog entry
 *
 * Priority tiers (0 = highest):
 * - 0: Featured (isFeatured flag) - manual curation, always top
 * - 1: Local playback supported - quick win for signed-in users
 * - 2: Streaming-only - discovery through streaming platforms
 *
 * Within the same tier, decayed engagement data acts as a secondary tiebreaker:
 * - Decayed engagement scores are calculated with 3% per-week decay
 * - Higher decayed scores are ranked first
 * - Engagement is based on user clicks (Press Play > Choose Platform > Platform Pills)
 * - Decay prevents old releases from permanently dominating while keeping strong performers ranked well
 * - System remains stable while catalog gradually stays fresh
 *
 * Finally within the same decayed engagement level, releases are sorted by date (newest first)
 */
function getCatalogPriority(entry: ListenCatalogEntry) {
  if (entry.isFeatured) {
    return 0
  }

  if (entry.supportsLocalPlayback) {
    return 1
  }

  return 2
}

function buildLocalCatalogEntry(release: Release): ListenCatalogEntry {
  const coverArtUrl = release.coverArtUrl ?? RELEASE_COVER_ART[release.id]
  const runtimeSeconds = release.tracks.reduce((sum, track) => {
    const duration = Number(track.duration)
    return sum + (Number.isFinite(duration) ? duration : 0)
  }, 0)
  const hasLocalPlayback = release.tracks.some(
    (track) => Boolean(track.audioUrl ?? track.previewUrl ?? getTrackAudioUrl(track.id)),
  )

  return {
    id: `release-${release.id}`,
    title: release.title,
    type: release.type,
    coverArtUrl,
    description: release.description,
    releaseLabel: release.releaseDate.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }),
    sortDate: release.releaseDate.toISOString(),
    routeHref: `/listen/${release.id}`,
    localReleaseId: release.id,
    supportsLocalPlayback: hasLocalPlayback,
    streamingLinks: createStreamingLinks(release.streamingLinks),
    trackCount: release.tracks.length,
    runtimeSeconds,
    isFeatured: release.isFeatured,
  }
}

/**
 * Build the complete listen catalog with intelligent prioritization
 *
 * PRIORITIZATION FLOW:
 * 1. Merge local playable releases with streaming catalog
 * 2. Sort by priority tier (featured > local playback > streaming)
 * 3. Within same tier, use decayed engagement data as secondary sort
 * 4. Within same decayed engagement level, sort by release date (newest first)
 *
 * ENGAGEMENT DATA WITH RECENCY DECAY:
 * - Tracks user interactions via analytics (see lib/analytics.ts)
 * - Events: press_play_click, choose_platform_click, platform_pill_click
 * - Engagement scores calculated and stored in lib/engagement-data.ts
 * - Updated periodically based on analytics review
 *
 * RECENCY DECAY:
 * - Decay rate: 3% per week since last engagement data update
 * - Formula: decayedScore = baseScore × (0.97 ^ weeksElapsed)
 * - Prevents old high-engagement releases from permanently dominating
 * - Gives new releases a fair chance to surface organically
 * - Example: 85-point release from 10 weeks ago → 74.1 points
 * - Acts as tiebreaker within priority tiers, not a replacement
 *
 * STABILITY:
 * - Featured releases always stay at top (manual curation)
 * - Local playback always ranks above streaming-only
 * - Decayed engagement only affects order within tiers
 * - New releases with no engagement data start at date-based ordering
 * - Prevents the system from becoming unstable while keeping catalog fresh
 *
 * EXAMPLE:
 * If we have releases in the "local playback" tier (all updated 4 weeks ago):
 * - Release A: 85 score (now ~81.3 after decay)
 * - Release B: 65 score (now ~61.9 after decay)
 * - Release C: 65 score, but released today (no decay, dates earlier)
 *
 * Order: A (higher decayed engagement) > C (same tier, newer) > B
 */
export async function getListenCatalog(releases: Release[]): Promise<ListenCatalogEntry[]> {
  const localEntries = releases.map(buildLocalCatalogEntry)
  const entryMap = new Map<string, ListenCatalogEntry>()
  const engagementMap = await getPersistedReleaseEngagement()

  for (const entry of STREAMING_CATALOG_SEEDS) {
    entryMap.set(normalizeTitle(entry.title), {
      ...entry,
      supportsLocalPlayback: false,
    })
  }

  for (const localEntry of localEntries) {
    const key = normalizeTitle(localEntry.title)
    const matchedStreamingEntry = entryMap.get(key)

    if (matchedStreamingEntry) {
      entryMap.set(key, {
        ...matchedStreamingEntry,
        ...localEntry,
        coverArtUrl:
          localEntry.coverArtUrl && !localEntry.coverArtUrl.includes('img.youtube.com')
            ? localEntry.coverArtUrl
            : matchedStreamingEntry.coverArtUrl ?? localEntry.coverArtUrl,
        description: localEntry.description ?? matchedStreamingEntry.description,
        releaseLabel: matchedStreamingEntry.releaseLabel ?? localEntry.releaseLabel,
        sortDate: matchedStreamingEntry.sortDate ?? localEntry.sortDate,
        streamingLinks: mergeStreamingLinks(
          matchedStreamingEntry.streamingLinks,
          localEntry.streamingLinks,
        ),
        supportsLocalPlayback: localEntry.supportsLocalPlayback,
      })
      continue
    }

    entryMap.set(key, localEntry)
  }

  return sortListenCatalogEntries(Array.from(entryMap.values()), engagementMap)
}

function sortListenCatalogEntries(
  entries: ListenCatalogEntry[],
  engagementMap: ReleaseEngagementMap,
) {
  return entries.sort((a, b) => {
    const priorityDelta = getCatalogPriority(a) - getCatalogPriority(b)

    if (priorityDelta !== 0) {
      return priorityDelta
    }

    // Within the same priority tier, use decayed engagement score as a tiebreaker
    // Decay gradually reduces engagement scores over time (3% per week)
    // This prevents old high-engagement releases from permanently dominating
    // Higher decayed scores rank first (descending)
    const engagementDelta =
      getDecayedEngagementScore(b.localReleaseId || b.id, engagementMap)
      - getDecayedEngagementScore(a.localReleaseId || a.id, engagementMap)

    if (engagementDelta !== 0) {
      return engagementDelta
    }

    // Finally, sort by date (newest first) within the same decayed engagement level
    return b.sortDate.localeCompare(a.sortDate)
  })
}
