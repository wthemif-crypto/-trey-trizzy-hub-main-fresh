'use client'

import Link from 'next/link'
import Image from 'next/image'
import type { Post } from '@/types'
import { getReleaseById } from '@/lib/data'
import { ArrowRight, FileText, Music2 } from 'lucide-react'

interface PostGridProps {
  posts: Post[]
  currentEraRelease?: { id: string; title: string } | null
}

const categoryLabels: Record<Post['category'], string> = {
  news: 'Press & Interviews',
  lyrics: 'Lyrics & Songwriting',
  updates: 'Rollout Updates',
  thoughts: 'Artist Thoughts',
  behind_the_music: 'Behind the Music',
}

const articleTypeLabels: Record<NonNullable<Post['articleType']>, string> = {
  release_story: 'Release & Era Story',
  artist_editorial: 'Artist Editorial',
  discovery: 'Discovery Guide',
}

export function PostGrid({ posts, currentEraRelease }: PostGridProps) {
  const featuredPost = posts.find((p) => p.isFeatured)
  const otherPosts = posts.filter((p) => p.id !== featuredPost?.id)

  return (
    <div className="space-y-10">
      {featuredPost ? (
        <FeaturedPostCard post={featuredPost} currentEraRelease={currentEraRelease} />
      ) : null}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {otherPosts.map((post) => (
          <PostCard key={post.id} post={post} currentEraRelease={currentEraRelease} />
        ))}
      </div>
    </div>
  )
}

function FeaturedPostCard({
  post,
  currentEraRelease,
}: {
  post: Post
  currentEraRelease?: { id: string; title: string } | null
}) {
  const relatedRelease = post.relatedReleaseId ? getReleaseById(post.relatedReleaseId) : undefined
  const eraLabel = relatedRelease?.title
    ? `From the "${relatedRelease.title}" era`
    : post.articleType
      ? articleTypeLabels[post.articleType]
      : categoryLabels[post.category]
  const isCurrentEra = relatedRelease?.id === currentEraRelease?.id

  return (
    <Link href={`/read/${post.slug}`} className="group block">
      <article className="overflow-hidden rounded-2xl bg-gradient-to-br from-secondary/50 to-secondary/20 ring-1 ring-border/10 transition-all hover:shadow-[0_20px_80px_rgba(0,0,0,0.15)]">
        <div className="flex flex-col">
          <div className="relative h-[350px] w-full bg-black/20 sm:h-[450px] md:h-[550px]">
            {post.coverImageUrl ? (
              <Image
                src={post.coverImageUrl}
                alt={post.title}
                fill
                className="object-contain transition-transform duration-500 group-hover:scale-105"
                sizes="100vw"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <FileText className="h-16 w-16 text-muted-foreground/20" />
              </div>
            )}
          </div>

          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center md:p-12">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="rounded-full bg-accent/20 px-3 py-1 text-xs font-medium capitalize text-accent">
                {isCurrentEra ? 'Current Era Story' : eraLabel}
              </span>
              <span className="text-xs text-muted-foreground">
                {new Date(post.publishedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </span>
            </div>

            <h2 className="mt-5 font-serif text-3xl font-bold italic text-balance transition-colors group-hover:text-accent sm:text-4xl md:text-5xl">
              {post.title}
            </h2>

            <p className="mt-4 max-w-2xl text-lg text-muted-foreground line-clamp-2">
              {post.excerpt}
            </p>

            <div className="mt-8 flex items-center gap-2 text-sm font-medium text-foreground transition-colors group-hover:text-accent">
              Read More
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </article>
    </Link>
  )
}

function PostCard({
  post,
}: {
  post: Post
  currentEraRelease?: { id: string; title: string } | null
}) {
  const relatedRelease = post.relatedReleaseId ? getReleaseById(post.relatedReleaseId) : undefined
  const badgeLabel = relatedRelease?.title
    ? `From the "${relatedRelease.title}" era`
    : post.articleType
      ? articleTypeLabels[post.articleType]
      : categoryLabels[post.category]

  return (
    <Link href={`/read/${post.slug}`} className="group block">
      <article className="h-full overflow-hidden rounded-xl bg-secondary/30 transition-all hover:bg-secondary/50">
        <div className="relative aspect-video w-full overflow-hidden bg-secondary">
          {post.coverImageUrl ? (
            <Image
              src={post.coverImageUrl}
              alt={post.title}
              fill
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <FileText className="h-10 w-10 text-muted-foreground/20" />
            </div>
          )}
          {relatedRelease ? (
            <div className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-white shadow-sm">
              {relatedRelease.title}
            </div>
          ) : null}
        </div>

        <div className="p-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
              {badgeLabel}
            </span>
            <span className="text-xs text-muted-foreground">
              {new Date(post.publishedAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
              })}
            </span>
          </div>

          <h3 className="mt-3 line-clamp-2 font-semibold transition-colors group-hover:text-accent">
            {post.title}
          </h3>

          <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
            {post.excerpt}
          </p>

          <div className="mt-4 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <Music2 className="h-3.5 w-3.5" />
            <span>
              {post.articleType === 'discovery'
                ? 'Discover, then follow the music'
                : relatedRelease
                  ? 'Listen after you read'
                  : 'Explore the story'}
            </span>
          </div>
        </div>
      </article>
    </Link>
  )
}
