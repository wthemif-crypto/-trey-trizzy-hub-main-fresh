'use client'

import { usePhotos, type Content } from '@/hooks/use-content'
import { useState } from 'react'
import { Lock, Loader2, X, ChevronLeft, ChevronRight, ImageIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { EmptyState } from '@/components/ui/empty-state'

const STATIC_PHOTOS: Content[] = [
  {
    id: 'editorial-portrait-apr-2026',
    title: 'Editorial Portrait',
    description: 'High-fashion studio editorial portrait.',
    type: 'photo',
    url: 'https://photoshop-api.adobe.io/v2/short-url/urn:aaid:ps:US:aa67bcba-b975-465c-85a1-01007efa5be3',
    thumbnail_url: 'https://photoshop-api.adobe.io/v2/short-url/urn:aaid:ps:US:aa67bcba-b975-465c-85a1-01007efa5be3',
    is_premium: false,
    is_published: true,
    metadata: {
      source: 'static-gallery',
      placement: 'gallery',
    },
    created_at: '2026-04-12T21:30:00.000Z',
    updated_at: '2026-04-12T21:30:00.000Z',
  },
]

function mergePhotos(dynamicPhotos: Content[]): Content[] {
  const merged = [...STATIC_PHOTOS, ...dynamicPhotos]
  const deduped = merged.filter(
    (item, index, items) => items.findIndex((entry) => entry.id === item.id) === index
  )

  return deduped.sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  )
}

export function GalleryGrid() {
  const { content: photos, isLoading } = usePhotos()
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const allPhotos = mergePhotos(photos)

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (allPhotos.length === 0) {
    return (
      <EmptyState
        icon={ImageIcon}
        title="Gallery Coming Soon"
        description="Exclusive photos and visual content will be available here soon."
      />
    )
  }

  const selectedPhoto = selectedIndex !== null ? allPhotos[selectedIndex] : null

  const handlePrev = () => {
    if (selectedIndex !== null && selectedIndex > 0) {
      setSelectedIndex(selectedIndex - 1)
    }
  }

  const handleNext = () => {
    if (selectedIndex !== null && selectedIndex < allPhotos.length - 1) {
      setSelectedIndex(selectedIndex + 1)
    }
  }

  return (
    <>
      {/* Masonry-style Grid */}
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
        {allPhotos.map((photo, index) => (
          <GalleryItem
            key={photo.id}
            photo={photo}
            onClick={() => setSelectedIndex(index)}
          />
        ))}
      </div>

      {/* Lightbox */}
      {selectedPhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm">
          {/* Close button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-4 z-10"
            onClick={() => setSelectedIndex(null)}
          >
            <X className="h-6 w-6" />
          </Button>

          {/* Navigation */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 disabled:opacity-30"
            onClick={handlePrev}
            disabled={selectedIndex === 0}
          >
            <ChevronLeft className="h-8 w-8" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 disabled:opacity-30"
            onClick={handleNext}
            disabled={selectedIndex === allPhotos.length - 1}
          >
            <ChevronRight className="h-8 w-8" />
          </Button>

          {/* Image */}
          <div className="relative max-h-[85vh] max-w-[90vw]">
            <img
              src={selectedPhoto.url}
              alt={selectedPhoto.title}
              className="max-h-[85vh] max-w-[90vw] object-contain"
            />
            
            {/* Caption */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/80 to-transparent p-6 pt-12">
              <h3 className="text-xl font-semibold">{selectedPhoto.title}</h3>
              {selectedPhoto.description && (
                <p className="mt-2 text-muted-foreground">{selectedPhoto.description}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function GalleryItem({ photo, onClick }: { photo: Content; onClick: () => void }) {
  return (
    <div
      className="group relative mb-4 cursor-pointer overflow-hidden rounded-xl break-inside-avoid"
      onClick={onClick}
    >
      <img
        src={photo.url}
        alt={photo.title}
        className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      
      {/* Premium badge */}
      {photo.is_premium && (
        <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
          <Lock className="h-3 w-3" />
          Premium
        </div>
      )}
      
      {/* Title overlay */}
      <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 transition-opacity group-hover:opacity-100">
        <h3 className="font-semibold text-white">{photo.title}</h3>
        <p className="mt-1 text-sm text-white/70" suppressHydrationWarning>
          {new Date(photo.created_at).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            timeZone: 'UTC',
          })}
        </p>
      </div>
    </div>
  )
}
