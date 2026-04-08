import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import { PlayerProvider } from '@/contexts/player-context'
import { MobileNav } from '@/components/navigation/mobile-nav'
import { DesktopNav } from '@/components/navigation/desktop-nav'
import { MobileHeader } from '@/components/navigation/mobile-header'
import { StickyPlayer } from '@/components/player/sticky-player'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Trey Trizzy | Official Artist Hub',
    template: '%s | Trey Trizzy',
  },
  description: 'The official home of Trey Trizzy. Listen to the latest music, watch exclusive videos, and join the community.',
  keywords: ['Trey Trizzy', 'music', 'artist', 'hip-hop', 'R&B', 'Memphis'],
  authors: [{ name: 'Trey Trizzy' }],
  creator: 'Trey Trizzy',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Trey Trizzy',
    title: 'Trey Trizzy | Official Artist Hub',
    description: 'The official home of Trey Trizzy. Listen to the latest music, watch exclusive videos, and join the community.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Trey Trizzy | Official Artist Hub',
    description: 'The official home of Trey Trizzy.',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8f8fc' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1a24' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`} suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <PlayerProvider>
            {/* Desktop Navigation */}
            <DesktopNav />
            
            {/* Mobile Header */}
            <MobileHeader />
            
            {/* Main Content */}
            <main className="min-h-screen pt-14 pb-32 md:pt-0 md:pb-24">
              {children}
            </main>
            
            {/* Sticky Music Player */}
            <StickyPlayer />
            
            {/* Mobile Bottom Navigation */}
            <MobileNav />
          </PlayerProvider>
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
