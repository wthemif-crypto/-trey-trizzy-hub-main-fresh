'use client'

import Link from 'next/link'
import type { Post } from '@/types'
import { ArrowLeft, Share2, Heart, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface PostContentProps {
  post: Post
}

export function PostContent({ post }: PostContentProps) {
  const formattedDate = new Date(post.publishedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <article className="pt-20 md:pt-24">
      {/* Back button */}
      <div className="mx-auto max-w-3xl px-6 py-4">
        <Link
          href="/read"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Posts
        </Link>
      </div>

      {/* Header */}
      <header className="mx-auto max-w-3xl px-6 pb-10">
        {/* Category & Date */}
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-accent/15 px-3.5 py-1.5 text-xs font-semibold capitalize text-accent border border-accent/30">
            {post.category.replace('_', ' ')}
          </span>
          <span className="text-sm font-medium text-muted-foreground/80">{formattedDate}</span>
        </div>

        {/* Title */}
        <h1 className="mt-8 font-serif text-4xl font-bold italic leading-tight text-balance sm:text-5xl md:text-6xl lg:text-7xl">
          {post.title}
        </h1>

        {/* Excerpt */}
        <p className="mt-6 text-xl leading-relaxed text-muted-foreground/90">
          {post.excerpt}
        </p>

        {/* Author */}
        <div className="mt-8 flex items-center justify-between pt-6 border-t border-border/20">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-accent/30 to-accent/10 ring-1 ring-accent/20">
              <span className="text-sm font-bold text-accent">{post.author.charAt(0)}</span>
            </div>
            <div>
              <p className="text-sm font-semibold">{post.author}</p>
              <p className="text-xs text-muted-foreground/70">Author</p>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="group rounded-full border-border/40 transition-all duration-200 hover:border-accent/40 hover:bg-accent/5">
              <Heart className="mr-2 h-4 w-4 transition-all group-hover:scale-110" />
              Save
            </Button>
            <Button variant="outline" size="sm" className="group rounded-full border-border/40 transition-all duration-200 hover:border-accent/40 hover:bg-accent/5">
              <Share2 className="mr-2 h-4 w-4 transition-all group-hover:scale-110" />
              Share
            </Button>
          </div>
        </div>
      </header>

      {/* Featured Image */}
      <div className="mx-auto max-w-4xl px-6 pb-8">
        <div className="aspect-video overflow-hidden rounded-2xl bg-secondary shadow-lg-dark ring-1 ring-border/20">
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-secondary to-secondary/80">
            <FileText className="h-16 w-16 text-muted-foreground/10" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-3xl px-6 py-12">
        <div className="prose prose-invert prose-lg max-w-none">
          {/* Render content - in production, use MDX or rich text renderer */}
          {post.content.split('\n\n').map((paragraph, i) => (
            <p key={i} className="mb-8 text-foreground/90 leading-relaxed text-base">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="mt-12 border-t border-border/20 pt-8">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/70">
              Tags
            </p>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-secondary/50 px-3.5 py-1.5 text-sm text-muted-foreground/80 border border-border/30 hover:border-accent/30 transition-all duration-200"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  )
}
