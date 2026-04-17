import type { MetadataRoute } from 'next'
import { getReleases } from '@/lib/data-service'
import { posts } from '@/lib/data'
import { absoluteUrl } from '@/lib/site-config'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const releases = await getReleases()

  const staticRoutes: MetadataRoute.Sitemap = [
    '',
    '/latest',
    '/listen',
    '/watch',
    '/gallery',
    '/read',
    '/about',
    '/merch',
    '/fan-access',
  ].map((path) => ({
    url: absoluteUrl(path || '/'),
    changeFrequency: path === '' ? 'daily' : 'weekly',
    priority: path === '' ? 1 : 0.8,
  }))

  const releaseRoutes: MetadataRoute.Sitemap = releases.map((release) => ({
    url: absoluteUrl(`/listen/${release.id}`),
    lastModified: release.updatedAt,
    changeFrequency: 'weekly',
    priority: release.id === '1' ? 0.9 : 0.7,
  }))

  const postRoutes: MetadataRoute.Sitemap = posts
    .filter((post) => post.isPublished)
    .map((post) => ({
      url: absoluteUrl(`/read/${post.slug}`),
      lastModified: post.updatedAt,
      changeFrequency: 'monthly',
      priority: post.isFeatured ? 0.7 : 0.5,
    }))

  return [...staticRoutes, ...releaseRoutes, ...postRoutes]
}
