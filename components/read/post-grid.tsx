'use client'

import Link from 'next/link'
import type { Post } from '@/types'
import { FileText, ArrowRight } from 'lucide-react'

interface PostGridProps {
  posts: Post[]
}

export function PostGrid({ posts }: PostGridProps) {
  const featuredPost = posts.find(p => p.isFeatured)
  const otherPosts = posts.filter(p => p.id !== featuredPost?.id)

  return (
    <div className="space-y-8">
      {/* Featured Post */}
      {featuredPost && (
        <FeaturedPostCard post={featuredPost} />
      )}

      {/* Other Posts */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {otherPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  )
}

function FeaturedPostCard({ post }: { post: Post }) {
  return (
    <Link href={`/read/${post.slug}`} className="group block">
      <article className="overflow-hidden rounded-2xl bg-gradient-to-br from-secondary/50 to-secondary/20">
        <div className="flex flex-col md:flex-row">
          {/* Image placeholder */}
          <div className="relative aspect-video w-full bg-secondary md:aspect-auto md:w-1/2">
            <div className="absolute inset-0 flex items-center justify-center">
              <FileText className="h-16 w-16 text-muted-foreground/20" />
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-1 flex-col justify-center p-6 md:p-8">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-accent/20 px-3 py-1 text-xs font-medium capitalize text-accent">
                {post.category.replace('_', ' ')}
              </span>
              <span className="text-xs text-muted-foreground">
                {new Date(post.publishedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric'
                })}
              </span>
            </div>
            
            <h2 className="mt-4 font-serif text-2xl font-bold italic transition-colors group-hover:text-accent sm:text-3xl">
              {post.title}
            </h2>
            
            <p className="mt-3 text-muted-foreground line-clamp-2">
              {post.excerpt}
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm font-medium text-foreground transition-colors group-hover:text-accent">
              Read More
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </article>
    </Link>
  )
}

function PostCard({ post }: { post: Post }) {
  return (
    <Link href={`/read/${post.slug}`} className="group block">
      <article className="h-full overflow-hidden rounded-xl bg-secondary/30 transition-all hover:bg-secondary/50">
        {/* Image placeholder */}
        <div className="relative aspect-video w-full bg-secondary">
          <div className="absolute inset-0 flex items-center justify-center">
            <FileText className="h-10 w-10 text-muted-foreground/20" />
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium capitalize text-muted-foreground">
              {post.category.replace('_', ' ')}
            </span>
            <span className="text-xs text-muted-foreground">
              {new Date(post.publishedAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric'
              })}
            </span>
          </div>
          
          <h3 className="mt-3 font-semibold transition-colors group-hover:text-accent line-clamp-2">
            {post.title}
          </h3>
          
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
            {post.excerpt}
          </p>
        </div>
      </article>
    </Link>
  )
}
