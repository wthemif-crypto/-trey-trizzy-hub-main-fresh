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
      <header className="mx-auto max-w-3xl px-6 pb-8">
        {/* Category & Date */}
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-accent/20 px-3 py-1 text-xs font-medium capitalize text-accent">
            {post.category.replace('_', ' ')}
          </span>
          <span className="text-sm text-muted-foreground">{formattedDate}</span>
        </div>

        {/* Title */}
        <h1 className="mt-6 font-serif text-3xl font-bold italic leading-tight sm:text-4xl md:text-5xl text-balance">
          {post.title}
        </h1>

        {/* Excerpt */}
        <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
          {post.excerpt}
        </p>

        {/* Author */}
        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
              <span className="text-sm font-medium">{post.author.charAt(0)}</span>
            </div>
            <div>
              <p className="text-sm font-medium">{post.author}</p>
              <p className="text-xs text-muted-foreground">Author</p>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="rounded-full">
              <Heart className="mr-2 h-4 w-4" />
              Save
            </Button>
            <Button variant="outline" size="sm" className="rounded-full">
              <Share2 className="mr-2 h-4 w-4" />
              Share
            </Button>
          </div>
        </div>
      </header>

      {/* Featured Image */}
      <div className="mx-auto max-w-4xl px-6">
        <div className="aspect-video overflow-hidden rounded-2xl bg-secondary">
          <div className="flex h-full items-center justify-center">
            <FileText className="h-16 w-16 text-muted-foreground/20" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-3xl px-6 py-12">
        <div className="prose prose-invert prose-lg max-w-none">
          {/* Render content - in production, use MDX or rich text renderer */}
          {post.content.split('\n\n').map((paragraph, i) => (
            <p key={i} className="mb-6 text-foreground/90 leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="mt-12 border-t border-border/30 pt-8">
            <p className="mb-3 text-sm font-medium uppercase tracking-wider text-muted-foreground">
              Tags
            </p>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-secondary px-3 py-1 text-sm text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  )
}
