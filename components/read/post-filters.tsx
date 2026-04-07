'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'

const filters = [
  { id: 'all', label: 'All' },
  { id: 'news', label: 'News' },
  { id: 'behind_the_music', label: 'Behind the Music' },
  { id: 'updates', label: 'Updates' },
  { id: 'thoughts', label: 'Thoughts' },
  { id: 'lyrics', label: 'Lyrics' },
]

export function PostFilters() {
  const [active, setActive] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      {/* Category filters */}
      <div className="scrollbar-hide -mx-6 flex gap-2 overflow-x-auto px-6 pb-2 md:mx-0 md:px-0 md:pb-0">
        {filters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => setActive(filter.id)}
            className={cn(
              'whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all',
              active === filter.id
                ? 'bg-foreground text-background'
                : 'bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground'
            )}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search posts..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="h-10 w-full rounded-full border-border/50 bg-secondary pl-10 md:w-64"
        />
      </div>
    </div>
  )
}
