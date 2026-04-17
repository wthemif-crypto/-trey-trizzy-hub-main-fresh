import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Film, Headphones } from 'lucide-react'
import { Footer } from '@/components/layout/footer'
import { GalleryGrid } from '@/components/gallery/gallery-grid'
import { galleryCategories, galleryItems } from '@/lib/gallery'

export const metadata: Metadata = {
  title: 'Gallery',
  description:
    'A premium visual archive for Trey Trizzy: campaign photography, press art, studio stills, and the imagery that shapes the current era.',
}

export default function GalleryPage() {
  return (
    <>
      <div className="pt-28 md:pt-36 pb-4">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-accent/90">
              Visual archive
            </p>
            <h1 className="mt-4 font-serif text-5xl font-bold italic leading-tight text-balance sm:text-6xl md:text-7xl lg:text-8xl">
              Gallery
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-muted-foreground/80">
              A tightly curated archive of campaign visuals, press portraits, and studio imagery that shape the current era.
            </p>
          </div>
        </div>
      </div>

      <div className="pb-10">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 rounded-[2rem] border border-white/10 bg-secondary/50 p-8 shadow-xl shadow-black/10 md:grid-cols-[1.3fr_0.7fr] md:p-10">
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-muted-foreground/70">
                What lives here
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                More than photos, it's the visual identity behind the music.
              </h2>
              <p className="text-base leading-7 text-muted-foreground/80">
                Explore the imagery supporting the current rollout: release art, editorial portraiture, and the studio moments that shape the sound.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl border border-border/30 bg-background/70 p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-muted-foreground/70">Campaign Visuals</p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/90">Signature imagery created for release rollout and promotional storytelling.</p>
                </div>
                <div className="rounded-3xl border border-border/30 bg-background/70 p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-muted-foreground/70">Press & portraits</p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/90">Images built for media, features, and editorial coverage.</p>
                </div>
                <div className="rounded-3xl border border-border/30 bg-background/70 p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-muted-foreground/70">Studio life</p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/90">A glimpse behind the scenes with Trey and his creative team.</p>
                </div>
                <div className="rounded-3xl border border-border/30 bg-background/70 p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-muted-foreground/70">Visual storytelling</p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/90">Photography that makes the music feel cinematic, intimate, and real.</p>
                </div>
              </div>
            </div>
            <div className="grid gap-3">
              <Link href="/watch" className="inline-flex items-center justify-between rounded-3xl border border-border/30 bg-background/80 px-5 py-4 text-sm font-semibold text-foreground transition hover:border-accent/40 hover:bg-accent/5">
                <span>Watch the latest video</span>
                <Film className="h-4 w-4" />
              </Link>
              <Link href="/listen" className="inline-flex items-center justify-between rounded-3xl border border-border/30 bg-background/80 px-5 py-4 text-sm font-semibold text-foreground transition hover:border-accent/40 hover:bg-accent/5">
                <span>Explore the current release</span>
                <Headphones className="h-4 w-4" />
              </Link>
              <Link href="/read" className="inline-flex items-center justify-between rounded-3xl border border-border/30 bg-background/80 px-5 py-4 text-sm font-semibold text-foreground transition hover:border-accent/40 hover:bg-accent/5">
                <span>Read the stories behind these visuals</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="pb-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-6 max-w-3xl text-muted-foreground/80">
            <p className="text-sm">
              Each collection is handpicked to reflect a different mode of Trey Trizzy's current
              era: campaign imagery, press portraits, studio sessions, and artwork that supports
              the rollout.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {galleryCategories.map((category) => (
              <div key={category.id} className="rounded-[2rem] border border-white/10 bg-background/80 p-6 shadow-card">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground/70">
                  {category.label}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-foreground/90">{category.description}</p>
                <p className="mt-6 text-xs uppercase tracking-[0.22em] text-muted-foreground/70">
                  {galleryItems.filter((item) => item.category === category.id).length} visuals
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-12">
        <div className="mx-auto max-w-7xl px-6">
          <GalleryGrid />
        </div>
      </div>

      <Footer />
    </>
  )
}
