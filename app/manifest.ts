import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Trey Trizzy',
    short_name: 'Trey Trizzy',
    description:
      'The official home of Trey Trizzy. Listen to the latest music, watch exclusive videos, and join the community.',
    start_url: '/',
    display: 'standalone',
    background_color: '#050505',
    theme_color: '#1a1a24',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
