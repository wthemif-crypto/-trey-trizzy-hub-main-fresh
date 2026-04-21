import { Metadata } from 'next'
import { getFeaturedRelease, posts } from '@/lib/data'
import { ReadHub } from '@/components/read/read-hub'
import { Footer } from '@/components/layout/footer'
import { BreadcrumbJsonLd } from '@/components/seo/breadcrumb-json-ld'

export const metadata: Metadata = {
  title: 'Read the story',
  description:
    'A curated storytelling hub for Trey Trizzy: press, rollout updates, behind-the-music stories, and the songs that matter now.',
}

export default function ReadPage() {
  const publishedPosts = posts
    .filter((post) => post.isPublished)
    .sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime())
  const featuredRelease = getFeaturedRelease()
  const hasPosts = publishedPosts.length > 0

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Read', path: '/read' }]} />

      <div className="pt-28 md:pt-36 pb-4">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <h1 className="font-serif text-5xl font-bold italic leading-tight text-balance sm:text-6xl md:text-7xl lg:text-8xl">
              Read the story
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-muted-foreground/80">
              Start here to understand Trey Trizzy's current era, the music behind the moments,
              and the stories that connect you deeper.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10 md:mt-14">
        <div className="mx-auto max-w-7xl px-6">
          {hasPosts ? (
            <ReadHub posts={publishedPosts} currentEraRelease={featuredRelease} />
          ) : (
            <div className="py-20">
              <p className="text-center text-lg text-muted-foreground/80">Stories are being curated. Check back soon.</p>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  )
}
