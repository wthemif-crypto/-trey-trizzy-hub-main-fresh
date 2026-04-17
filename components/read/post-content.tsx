'use client'

import Link from 'next/link'
import Image from 'next/image'
import type { Post, Release } from '@/types'
import { ArrowLeft, Share2, Heart, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface PostContentProps {
  post: Post
  relatedRelease?: Release | null
  relatedPosts: Post[]
}

export function PostContent({ post, relatedRelease, relatedPosts }: PostContentProps) {
  const formattedDate = new Date(post.publishedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <article className="pt-20 md:pt-24">
      <div className="mx-auto max-w-3xl px-6 py-4">
        <Link
          href="/read"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Read
        </Link>
      </div>

      <header className="mx-auto max-w-3xl px-6 pb-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-accent/15 px-3.5 py-1.5 text-xs font-semibold capitalize text-accent border border-accent/30">
            {post.category.replace('_', ' ')}
          </span>
          <span className="text-sm font-medium text-muted-foreground/80">{formattedDate}</span>
          {relatedRelease ? (
            <Link
              href={`/listen/${relatedRelease.id}`}
              className="rounded-full bg-secondary/70 px-3.5 py-1.5 text-xs font-semibold text-muted-foreground transition hover:bg-secondary/90"
            >
              Listen: {relatedRelease.title}
            </Link>
          ) : null}
        </div>

        <h1 className="mt-8 font-serif text-4xl font-bold italic leading-tight text-balance sm:text-5xl md:text-6xl lg:text-7xl">
          {post.title}
        </h1>

        <p className="mt-6 text-xl leading-relaxed text-muted-foreground/90">{post.excerpt}</p>

        <div className="mt-8 flex flex-col gap-4 border-t border-border/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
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

      <div className="mx-auto max-w-4xl px-6 pb-8">
        <div className="aspect-video overflow-hidden rounded-2xl bg-secondary shadow-lg-dark ring-1 ring-border/20">
          {post.coverImageUrl ? (
            <Image
              src={post.coverImageUrl}
              alt={post.title}
              width={1200}
              height={675}
              className="h-full w-full object-contain"
              priority
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-secondary to-secondary/80">
              <FileText className="h-16 w-16 text-muted-foreground/10" />
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-6 py-12 space-y-12">
        <div className="prose prose-invert prose-lg max-w-none">
          {post.content.split('\n\n').map((paragraph, i) => (
            <p key={i} className="mb-8 text-foreground/90 leading-relaxed text-base">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="rounded-3xl bg-secondary/70 p-8 ring-1 ring-border/20">
          <h2 className="text-2xl font-semibold text-foreground">Where to go next</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground/80">
            Every post should help connect you back to the music, the visuals, or the story behind the release.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Link href={relatedRelease ? `/listen/${relatedRelease.id}` : '/listen'} className="rounded-2xl border border-border/30 bg-background/90 p-5 text-left transition hover:border-accent/40 hover:bg-accent/5">
              <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground/70">Listen</p>
              <p className="mt-2 font-semibold text-foreground">{relatedRelease ? `Hear ${relatedRelease.title}` : 'Explore the music'}</p>
            </Link>
            <Link href="/watch" className="rounded-2xl border border-border/30 bg-background/90 p-5 text-left transition hover:border-accent/40 hover:bg-accent/5">
              <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground/70">Watch</p>
              <p className="mt-2 font-semibold text-foreground">See the latest visual story</p>
            </Link>
          </div>
        </div>

        {relatedPosts.length > 0 && (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground/70">Related stories</p>
                <h2 className="mt-2 text-2xl font-semibold text-foreground">Continue exploring the story</h2>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {relatedPosts.map((relatedPost) => (
                <Link
                  key={relatedPost.id}
                  href={`/read/${relatedPost.slug}`}
                  className="rounded-3xl border border-border/30 bg-background/90 p-5 transition hover:border-accent/40 hover:bg-accent/5"
                >
                  <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground/70">{relatedPost.category.replace('_', ' ')}</p>
                  <h3 className="mt-3 font-semibold text-foreground">{relatedPost.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground/80 line-clamp-3">{relatedPost.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        )}

        {post.tags.length > 0 && (
          <div className="rounded-3xl border border-border/20 bg-background/80 p-8">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground/70">Tags</p>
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
