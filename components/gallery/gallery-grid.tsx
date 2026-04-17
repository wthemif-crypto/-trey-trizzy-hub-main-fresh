'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { galleryItems, galleryCategories } from '@/lib/gallery'

export function GalleryGrid() {
  const [currentIndex, setCurrentIndex] = useState<number>(0)
  const featuredItems = galleryItems.filter((item) => item.featured)
  const activeItem = featuredItems[currentIndex] ?? galleryItems[0]

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? featuredItems.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === featuredItems.length - 1 ? 0 : prev + 1))
  }

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-10">
      <div className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-black/10 shadow-[0_40px_120px_-60px_rgba(0,0,0,0.75)]">
        <div className="relative aspect-[21/9] w-full">
          <Image
            src={activeItem.imageUrl}
            alt={activeItem.title}
            fill
            className="object-cover transition duration-500"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
            <span className="inline-flex rounded-full border border-white/15 bg-black/40 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-white/90">
              {activeItem.badge || 'Gallery'}
            </span>
            <h2 className="mt-4 max-w-3xl font-serif text-3xl font-bold italic leading-tight text-white sm:text-4xl">
              {activeItem.title}
            </h2>
            {activeItem.description ? (
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
                {activeItem.description}
              </p>
            ) : null}
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="absolute left-5 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/10 bg-black/20 text-white opacity-0 transition duration-300 hover:bg-black/40 group-hover:opacity-100"
          onClick={handlePrev}
        >
          <ChevronLeft className="h-6 w-6" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-5 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/10 bg-black/20 text-white opacity-0 transition duration-300 hover:bg-black/40 group-hover:opacity-100"
          onClick={handleNext}
        >
          <ChevronRight className="h-6 w-6" />
        </Button>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {galleryCategories.map((category) => (
          <div key={category.id} className="rounded-[1.75rem] border border-white/10 bg-background/80 p-6 shadow-card">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground/70">
              {category.label}
            </p>
            <p className="mt-3 text-sm leading-6 text-foreground/90">{category.description}</p>
            <p className="mt-5 text-xs uppercase tracking-[0.2em] text-muted-foreground/70">
              {galleryItems.filter((item) => item.category === category.id).length} visuals
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {galleryItems.slice(0, 6).map((item) => (
          <div key={item.id} className="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-zinc-950/70 transition hover:-translate-y-1 hover:border-accent/30">
            <div className="relative aspect-[5/4] w-full overflow-hidden bg-zinc-950">
              <Image src={item.imageUrl} alt={item.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
            </div>
            <div className="space-y-2 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-muted-foreground/70">
                {item.badge || item.category}
              </p>
              <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
              {item.description ? <p className="text-sm leading-6 text-muted-foreground/80">{item.description}</p> : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
