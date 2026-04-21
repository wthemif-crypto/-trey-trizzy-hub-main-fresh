'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import type { Post, Release } from '@/types'
import { ArrowRight, Compass, Music2, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PostFilters } from '@/components/read/post-filters'
import { PostGrid } from '@/components/read/post-grid'

const storyFilters = [
  { id: 'all', label: 'All Stories' },
  { id: 'current_era', label: 'Current Era' },
  { id: 'featured', label: 'Featured' },
  { id: 'behind_the_music', label: 'Behind the Music' },
  { id: 'updates', label: 'Rollout Updates' },
  { id: 'news', label: 'Press & Interviews' },
  { id: 'thoughts', label: 'Artist Thoughts' },
  { id: 'discovery', label: 'Discovery Guides' },
]

interface ReadHubProps {
  posts: Post[]
  currentEraRelease?: Release | null
}

export function ReadHub({ posts, currentEraRelease }: ReadHubProps) {
  const [activeFilter, setActiveFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredPosts = useMemo(() => {
    let visible = posts

    if (activeFilter === 'current_era' && currentEraRelease) {
      visible = visible.filter((post) => post.relatedReleaseId === currentEraRelease.id)
    } else if (activeFilter === 'discovery') {
      visible = visible.filter((post) => post.articleType === 'discovery')
    } else if (activeFilter === 'featured') {
      visible = visible.filter((post) => post.isFeatured)
    } else if (activeFilter !== 'all') {
      visible = visible.filter((post) => post.category === activeFilter)
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      visible = visible.filter((post) => {
        return (
          post.title.toLowerCase().includes(query) ||
          post.excerpt.toLowerCase().includes(query) ||
          post.tags.some((tag) => tag.toLowerCase().includes(query)) ||
          post.discoveryTopic?.toLowerCase().includes(query)
        )
      })
    }

    return visible
  }, [activeFilter, posts, searchQuery, currentEraRelease])

  const recommendedStories = useMemo(() => {
    const seen = new Set<string>()
    const candidates = [
      ...posts.filter((post) => post.isFeatured),
      ...posts.filter((post) => post.relatedReleaseId === currentEraRelease?.id),
      ...posts.filter((post) => ['news', 'behind_the_music', 'updates'].includes(post.category)),
    ]

    return candidates.filter((post) => {
      if (seen.has(post.id)) return false
      seen.add(post.id)
      return true
    }).slice(0, 3)
  }, [posts, currentEraRelease])

  const discoveryStories = useMemo(
    () => posts.filter((post) => post.articleType === 'discovery').slice(0, 4),
    [posts]
  )

  const heroReleaseLink = currentEraRelease ? `/listen/${currentEraRelease.id}` : '/listen'

  return (
    <div className="space-y-14">
      <section className="grid gap-8 lg:grid-cols-[1.4fr_0.9fr]">
        <div className="rounded-[2rem] bg-secondary/60 p-8 ring-1 ring-border/30 sm:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground/70">
            Start here</p>
          <h2 className="mt-4 font-serif text-4xl font-bold italic leading-tight text-balance sm:text-5xl">
            The stories that make the music mean more.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground/80 sm:text-lg">
            Designed for first-time visitors and long-time fans alike: discover the current release era, the music behind the songs, and the moments that matter now.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <Link href={heroReleaseLink} className="inline-flex items-center justify-between rounded-2xl border border-border/40 bg-background/80 px-5 py-4 text-left text-sm font-semibold text-foreground transition hover:border-accent/40 hover:bg-accent/5">
              <span>Listen to the current release</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/watch" className="inline-flex items-center justify-between rounded-2xl border border-border/40 bg-background/80 px-5 py-4 text-left text-sm font-semibold text-foreground transition hover:border-accent/40 hover:bg-accent/5">
              <span>Watch the latest visuals</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/latest" className="inline-flex items-center justify-between rounded-2xl border border-border/40 bg-background/80 px-5 py-4 text-left text-sm font-semibold text-foreground transition hover:border-accent/40 hover:bg-accent/5">
              <span>See the current rollout</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/fan-access" className="inline-flex items-center justify-between rounded-2xl border border-border/40 bg-background/80 px-5 py-4 text-left text-sm font-semibold text-foreground transition hover:border-accent/40 hover:bg-accent/5">
              <span>Join Fan Access</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="grid gap-5">
          <article className="rounded-[2rem] bg-secondary/60 p-8 ring-1 ring-border/30 sm:p-10">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-muted-foreground/70">
              <span className="rounded-full border border-border/30 px-2.5 py-1">Current Era</span>
              <span className="text-muted-foreground/70">{currentEraRelease?.title ?? 'Latest release'}</span>
            </div>
            <h3 className="mt-4 text-3xl font-semibold tracking-tight text-foreground">{currentEraRelease ? `Stories anchored in “${currentEraRelease.title}”` : 'A story hub for the latest music'}</h3>
            <p className="mt-4 text-sm leading-6 text-muted-foreground/80">
              {currentEraRelease
                ? `Connect this era’s rollout posts, behind-the-music writing, and press coverage back to the release that matters now.`
                : 'Curated coverage, updates, and artist reflections that help you understand the music and the moment.'}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild variant="secondary" className="w-full sm:w-auto">
                <Link href={heroReleaseLink}>Listen to {currentEraRelease?.title ?? 'the current music'}</Link>
              </Button>
              <Button asChild className="w-full sm:w-auto">
                <Link href="/watch">Watch the video</Link>
              </Button>
            </div>
          </article>

          <article className="rounded-[2rem] bg-secondary/60 p-8 ring-1 ring-border/30 sm:p-10">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-muted-foreground/70">
              <Zap className="h-4 w-4 text-accent" />
              Highlights</div>
            <h3 className="mt-4 text-2xl font-semibold text-foreground">Start with these stories</h3>
            <div className="mt-6 space-y-4">
              {recommendedStories.map((post) => (
                <Link key={post.id} href={`/read/${post.slug}`} className="group block rounded-3xl border border-border/30 bg-background/80 p-5 transition hover:border-accent/40 hover:bg-accent/5">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground/70">{post.category.replace('_', ' ')}</p>
                    <span className="text-xs text-muted-foreground">{new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                  </div>
                  <h4 className="mt-3 text-lg font-semibold text-foreground transition group-hover:text-accent">{post.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground/80 line-clamp-2">{post.excerpt}</p>
                </Link>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="space-y-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-muted-foreground/70">Browse the hub</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Curated stories by release, emotion, and moment.</h2>
          </div>
          <div className="max-w-xl text-sm leading-6 text-muted-foreground/80">
            Find the best entry points, discover the current rollout, and jump from stories to songs, videos, or Fan Access with confidence.
          </div>
        </div>

        <PostFilters
          activeFilter={activeFilter}
          filterOptions={storyFilters}
          searchQuery={searchQuery}
          onFilterChange={setActiveFilter}
          onSearchChange={setSearchQuery}
        />
      </section>

      {discoveryStories.length > 0 ? (
        <section className="space-y-8 rounded-[2rem] border border-border/20 bg-secondary/30 p-8 shadow-xl-dark sm:p-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-muted-foreground/70">
                Discover the world behind the music
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Evergreen stories built for discovery, then connected back to the records.
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground/80 sm:text-base">
                These editorial pieces open the door to broader search topics around songwriting,
                independent artist growth, Memphis perspective, and music rollout strategy,
                while still guiding readers back to Trey Trizzy music, visuals, and Fan Access.
              </p>
            </div>
            <Button asChild variant="secondary" className="w-full sm:w-auto">
              <Link href="/fan-access">Join Fan Access</Link>
            </Button>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {discoveryStories.map((post) => (
              <Link
                key={post.id}
                href={`/read/${post.slug}`}
                className="group rounded-[1.6rem] border border-white/8 bg-background/75 p-6 transition-all duration-300 hover:border-accent/35 hover:bg-accent/5"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-accent/85">
                    <Compass className="h-3.5 w-3.5" />
                    {post.discoveryTopic ?? 'Discovery'}
                  </span>
                  <span className="text-xs text-muted-foreground/70">
                    {new Date(post.publishedAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                </div>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground/80">
                  {post.excerpt}
                </p>
                <div className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground/80">
                  <Music2 className="h-3.5 w-3.5" />
                  Read, then follow the music
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <PostGrid posts={filteredPosts} currentEraRelease={currentEraRelease} />
    </div>
  )
}
