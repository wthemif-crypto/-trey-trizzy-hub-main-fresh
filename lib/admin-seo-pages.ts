import { posts, releases, videos } from '@/lib/data'

export type AdminSeoPageGroup = 'Core pages' | 'Dynamic templates' | 'Protected pages' | 'Utility pages'

export type AdminSeoPageEntry = {
  label: string
  route: string
  previewHref: string
  group: AdminSeoPageGroup
  metadataMode: 'Static metadata' | 'Dynamic metadata' | 'Protected metadata'
  status: 'Live' | 'Dynamic' | 'Protected'
  note: string
  contentCount?: number
}

function getFirstReleasePreviewHref() {
  return releases[0] ? `/listen/${releases[0].id}` : '/listen'
}

function getFirstVideoPreviewHref() {
  return videos[0] ? `/watch/${videos[0].id}` : '/watch'
}

function getFirstPostPreviewHref() {
  return posts[0] ? `/read/${posts[0].slug}` : '/read'
}

export function getAdminSeoPageInventory(): AdminSeoPageEntry[] {
  return [
    {
      label: 'Homepage',
      route: '/',
      previewHref: '/',
      group: 'Core pages',
      metadataMode: 'Static metadata',
      status: 'Live',
      note: 'Primary brand entry with custom title, description, and social preview metadata.',
    },
    {
      label: 'Latest',
      route: '/latest',
      previewHref: '/latest',
      group: 'Core pages',
      metadataMode: 'Static metadata',
      status: 'Live',
      note: 'Current campaign landing page with dedicated metadata for the latest live push.',
    },
    {
      label: 'Listen',
      route: '/listen',
      previewHref: '/listen',
      group: 'Core pages',
      metadataMode: 'Static metadata',
      status: 'Live',
      note: 'Public release index tied to the current catalog.',
      contentCount: releases.length,
    },
    {
      label: 'Watch',
      route: '/watch',
      previewHref: '/watch',
      group: 'Core pages',
      metadataMode: 'Static metadata',
      status: 'Live',
      note: 'Official video hub with its own search-facing title and description.',
      contentCount: videos.length,
    },
    {
      label: 'Read',
      route: '/read',
      previewHref: '/read',
      group: 'Core pages',
      metadataMode: 'Static metadata',
      status: 'Live',
      note: 'Story and press hub backed by published editorial content.',
      contentCount: posts.filter((post) => post.isPublished).length,
    },
    {
      label: 'About',
      route: '/about',
      previewHref: '/about',
      group: 'Core pages',
      metadataMode: 'Static metadata',
      status: 'Live',
      note: 'Artist narrative page with dedicated metadata and branded positioning copy.',
    },
    {
      label: 'Gallery',
      route: '/gallery',
      previewHref: '/gallery',
      group: 'Core pages',
      metadataMode: 'Static metadata',
      status: 'Live',
      note: 'Image-led public gallery with standalone metadata.',
    },
    {
      label: 'Merch',
      route: '/merch',
      previewHref: '/merch',
      group: 'Core pages',
      metadataMode: 'Static metadata',
      status: 'Live',
      note: 'Merch page with dedicated metadata and storefront intent.',
    },
    {
      label: 'Partnerships',
      route: '/partnerships',
      previewHref: '/partnerships',
      group: 'Core pages',
      metadataMode: 'Static metadata',
      status: 'Live',
      note: 'Brand partnership page with custom metadata and campaign positioning.',
    },
    {
      label: 'BandLab partnership detail',
      route: '/partnerships/bandlab',
      previewHref: '/partnerships/bandlab',
      group: 'Utility pages',
      metadataMode: 'Static metadata',
      status: 'Live',
      note: 'Campaign-specific partnership detail page under the public partnerships tree.',
    },
    {
      label: 'Fan Access',
      route: '/fan-access',
      previewHref: '/fan-access',
      group: 'Core pages',
      metadataMode: 'Static metadata',
      status: 'Live',
      note: 'Acquisition page for premium access with public indexing intent.',
    },
    {
      label: 'Fan Hub',
      route: '/fan-hub',
      previewHref: '/fan-hub',
      group: 'Protected pages',
      metadataMode: 'Protected metadata',
      status: 'Protected',
      note: 'Members-only destination behind login, still carrying page-level metadata.',
    },
    {
      label: 'Fan Hub Vault',
      route: '/fan-hub/vault',
      previewHref: '/fan-hub/vault',
      group: 'Protected pages',
      metadataMode: 'Protected metadata',
      status: 'Protected',
      note: 'Protected member vault with separate metadata from the main Fan Hub page.',
    },
    {
      label: 'Leave Me Be exclusive',
      route: '/fan-hub/vault/leave-me-be',
      previewHref: '/fan-hub/vault/leave-me-be',
      group: 'Protected pages',
      metadataMode: 'Protected metadata',
      status: 'Protected',
      note: 'Protected exclusive content route nested inside the member vault.',
    },
    {
      label: 'Release detail template',
      route: '/listen/[id]',
      previewHref: getFirstReleasePreviewHref(),
      group: 'Dynamic templates',
      metadataMode: 'Dynamic metadata',
      status: 'Dynamic',
      note: 'Generated from real release data and release-specific SEO helpers.',
      contentCount: releases.length,
    },
    {
      label: 'Video detail template',
      route: '/watch/[id]',
      previewHref: getFirstVideoPreviewHref(),
      group: 'Dynamic templates',
      metadataMode: 'Dynamic metadata',
      status: 'Dynamic',
      note: 'Generated from the active video record chosen at runtime.',
      contentCount: videos.length,
    },
    {
      label: 'Story detail template',
      route: '/read/[slug]',
      previewHref: getFirstPostPreviewHref(),
      group: 'Dynamic templates',
      metadataMode: 'Dynamic metadata',
      status: 'Dynamic',
      note: 'Generated from each published post title and excerpt.',
      contentCount: posts.filter((post) => post.isPublished).length,
    },
    {
      label: 'Privacy',
      route: '/privacy',
      previewHref: '/privacy',
      group: 'Utility pages',
      metadataMode: 'Static metadata',
      status: 'Live',
      note: 'Utility/legal page with metadata already defined.',
    },
    {
      label: 'Terms',
      route: '/terms',
      previewHref: '/terms',
      group: 'Utility pages',
      metadataMode: 'Static metadata',
      status: 'Live',
      note: 'Terms page with explicit metadata for legal search coverage.',
    },
    {
      label: 'Unsubscribe',
      route: '/unsubscribe',
      previewHref: '/unsubscribe',
      group: 'Utility pages',
      metadataMode: 'Static metadata',
      status: 'Live',
      note: 'Email compliance route inside the public site flow.',
    },
  ]
}

export function getAdminSeoSummary() {
  const inventory = getAdminSeoPageInventory()

  return {
    totalRoutes: inventory.length,
    dynamicTemplates: inventory.filter((entry) => entry.status === 'Dynamic').length,
    protectedRoutes: inventory.filter((entry) => entry.status === 'Protected').length,
    contentBackedRoutes: inventory.filter((entry) => typeof entry.contentCount === 'number').length,
  }
}
