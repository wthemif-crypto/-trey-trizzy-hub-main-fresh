'use client'

import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Search, Music, Video, FileText, X } from 'lucide-react'
import { releases, videos, posts } from '@/lib/data'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { VisuallyHidden } from '@radix-ui/react-visually-hidden'

interface SearchModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SearchModal({ open, onOpenChange }: SearchModalProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<{
    releases: typeof releases
    videos: typeof videos
    posts: typeof posts
  }>({ releases: [], videos: [], posts: [] })

  useEffect(() => {
    if (!query.trim()) {
      setResults({ releases: [], videos: [], posts: [] })
      return
    }

    const searchTerm = query.toLowerCase()
    
    setResults({
      releases: releases.filter(r => 
        r.title.toLowerCase().includes(searchTerm) ||
        r.description?.toLowerCase().includes(searchTerm)
      ),
      videos: videos.filter(v => 
        v.title.toLowerCase().includes(searchTerm) ||
        v.description?.toLowerCase().includes(searchTerm)
      ),
      posts: posts.filter(p => 
        p.title.toLowerCase().includes(searchTerm) ||
        p.excerpt.toLowerCase().includes(searchTerm)
      ),
    })
  }, [query])

  const hasResults = results.releases.length > 0 || results.videos.length > 0 || results.posts.length > 0

  // Keyboard shortcut to open search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        onOpenChange(true)
      }
    }
    
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onOpenChange])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="search-modal-shell glass-strong gap-0 overflow-hidden p-0 sm:rounded-2xl">
        <VisuallyHidden>
          <DialogTitle>Search</DialogTitle>
        </VisuallyHidden>
        
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-border/50 px-4 py-3">
          <Search className="h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search music, videos, posts..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 border-0 bg-transparent px-0 text-lg placeholder:text-muted-foreground/60 focus-visible:ring-0"
            autoFocus
          />
          <button
            onClick={() => onOpenChange(false)}
            className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto p-4">
          {!query.trim() ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Search className="mb-4 h-12 w-12 text-muted-foreground/30" />
              <p className="text-muted-foreground">
                Search for songs, videos, or posts
              </p>
              <p className="mt-2 text-xs text-muted-foreground/60">
                Press <kbd className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs">⌘K</kbd> anytime to search
              </p>
            </div>
          ) : !hasResults ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <p className="text-muted-foreground">
                No results found for &quot;{query}&quot;
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Releases */}
              {results.releases.length > 0 && (
                <div>
                  <h3 className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    <Music className="h-4 w-4" />
                    Music
                  </h3>
                  <div className="space-y-1">
                    {results.releases.map((release) => (
                      <Link
                        key={release.id}
                        href={`/listen/${release.id}`}
                        onClick={() => onOpenChange(false)}
                        className={cn(
                          'flex items-center gap-4 rounded-lg px-3 py-3 transition-colors',
                          'hover:bg-secondary'
                        )}
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
                          <Music className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="font-medium">{release.title}</p>
                          <p className="text-sm text-muted-foreground capitalize">
                            {release.type}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Videos */}
              {results.videos.length > 0 && (
                <div>
                  <h3 className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    <Video className="h-4 w-4" />
                    Videos
                  </h3>
                  <div className="space-y-1">
                    {results.videos.map((video) => (
                      <Link
                        key={video.id}
                        href={`/watch/${video.id}`}
                        onClick={() => onOpenChange(false)}
                        className={cn(
                          'flex items-center gap-4 rounded-lg px-3 py-3 transition-colors',
                          'hover:bg-secondary'
                        )}
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
                          <Video className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="font-medium">{video.title}</p>
                          <p className="text-sm text-muted-foreground capitalize">
                            {video.type.replace('_', ' ')}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Posts */}
              {results.posts.length > 0 && (
                <div>
                  <h3 className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    <FileText className="h-4 w-4" />
                    Posts
                  </h3>
                  <div className="space-y-1">
                    {results.posts.map((post) => (
                      <Link
                        key={post.id}
                        href={`/read/${post.slug}`}
                        onClick={() => onOpenChange(false)}
                        className={cn(
                          'flex items-center gap-4 rounded-lg px-3 py-3 transition-colors',
                          'hover:bg-secondary'
                        )}
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
                          <FileText className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="font-medium">{post.title}</p>
                          <p className="text-sm text-muted-foreground capitalize">
                            {post.category.replace('_', ' ')}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
