import type { MetadataRoute } from 'next'
import { SITEMAP_URL, SITE_URL } from '@/lib/site-config'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: SITEMAP_URL,
    host: SITE_URL,
  }
}
