import { Metadata } from 'next'
import { posts } from '@/lib/data'
import { PostGrid } from '@/components/read/post-grid'
import { PostFilters } from '@/components/read/post-filters'
import { Footer } from '@/components/layout/footer'
import { FileText } from 'lucide-react'
import { EmptyState } from '@/components/ui/empty-state'

export const metadata: Metadata = {
  title: 'Read',
  description: 'News, updates, stories behind the music, and more from Trey Trizzy.',
}

export default function ReadPage() {
  const publishedPosts = posts.filter(p => p.isPublished)
  const hasPosts = publishedPosts.length > 0

  return (
    <>
      {/* Page Header */}
      <div className="pt-24 md:pt-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <h1 className="font-serif text-4xl font-bold italic sm:text-5xl md:text-6xl">
              Read
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              News, stories behind the music, and thoughts from the journey.
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-8 md:mt-12">
        <div className="mx-auto max-w-7xl px-6">
          <PostFilters />
        </div>
      </div>

      {/* Content */}
      <div className="mt-8 md:mt-12 pb-8">
        <div className="mx-auto max-w-7xl px-6">
          {hasPosts ? (
            <PostGrid posts={publishedPosts} />
          ) : (
            <EmptyState
              icon={FileText}
              title="Stories Coming Soon"
              description="New posts and updates are on the way. Check back soon."
            />
          )}
        </div>
      </div>

      <Footer />
    </>
  )
}
