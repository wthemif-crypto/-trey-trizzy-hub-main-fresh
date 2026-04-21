import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import { PlayerProvider } from '@/contexts/player-context'
import { MobileNav } from '../components/navigation/mobile-nav'
import { DesktopNav } from '../components/navigation/desktop-nav'
import { MobileHeader } from '../components/navigation/mobile-header'
import { StickyPlayer } from '@/components/player/sticky-player'
import { PromoBanner } from '@/components/promo/promo-banner'
import { PromoModal } from '@/components/promo/promo-modal'
import { SITE_URL, absoluteUrl } from '@/lib/site-config'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Trey Trizzy | Official Website',
    template: '%s | Trey Trizzy',
  },
  description:
    'Official website of Trey Trizzy, a Memphis independent artist creating Trap R&B, Utility Music™, and The Human Standard™.',
  keywords: [
    'Trey Trizzy',
    'Trey Trizzy official website',
    'Memphis independent artist',
    'Memphis Trap R&B artist',
    'Trap R&B',
    'Utility Music',
    'The Human Standard',
    'official music videos',
    'official releases',
  ],
  authors: [{ name: 'Trey Trizzy' }],
  creator: 'Trey Trizzy',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Trey Trizzy',
    title: 'Trey Trizzy | Official Website',
    description:
      'Official website of Trey Trizzy, a Memphis independent artist creating Trap R&B, Utility Music™, and The Human Standard™.',
    images: [
      {
        url: absoluteUrl('/brand/trey-trizzy-logo-source.png'),
        alt: 'Trey Trizzy official logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Trey Trizzy | Official Website',
    description:
      'Official website of Trey Trizzy, a Memphis independent artist creating Trap R&B, Utility Music™, and The Human Standard™.',
    images: [absoluteUrl('/brand/trey-trizzy-logo-source.png')],
  },
  robots: {
    index: true,
    follow: true,
  },
  manifest: '/manifest.webmanifest',
  verification: {
    google: 'Qnv5OnO461adf0kytNj9s6i_LOdPE5kZzWhcLvOKKUo',
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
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
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&family=Playfair+Display:wght@400..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="app-body font-sans antialiased" suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <PlayerProvider>
            {/* Promotional Banner - TEMPORARY */}
            <PromoBanner />
            
            {/* Desktop Navigation */}
            <DesktopNav />
            
            {/* Mobile Header */}
            <MobileHeader />
            
            {/* Main Content - extra top padding for promo banner */}
            <main className="app-main-shell pt-24 pb-32 md:pt-10 md:pb-24">
              {children}
            </main>
            
            {/* Sticky Music Player */}
            <StickyPlayer />
            
            {/* Mobile Bottom Navigation */}
            <MobileNav />
            
            {/* Promotional Modal - TEMPORARY */}
            <PromoModal />
          </PlayerProvider>
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
