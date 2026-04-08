import { Metadata } from 'next'
import { Footer } from '@/components/layout/footer'
import { GalleryGrid } from '@/components/gallery/gallery-grid'

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Exclusive photos and visual art from Trey Trizzy.',
}

export default function GalleryPage() {
  return (
    <>
      {/* Page Header */}
      <div className="pt-28 md:pt-36 pb-4">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <h1 className="font-serif text-5xl font-bold italic leading-tight text-balance sm:text-6xl md:text-7xl lg:text-8xl">
              Gallery
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-muted-foreground/80">
              Exclusive photos, artwork, and visual moments captured along the journey.
            </p>
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="py-12">
        <div className="mx-auto max-w-7xl px-6">
          <GalleryGrid />
        </div>
      </div>

      <Footer />
    </>
  )
}
