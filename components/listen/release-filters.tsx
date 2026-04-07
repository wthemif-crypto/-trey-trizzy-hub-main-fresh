'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

const filters = [
  { id: 'all', label: 'All' },
  { id: 'album', label: 'Albums' },
  { id: 'ep', label: 'EPs' },
  { id: 'single', label: 'Singles' },
  { id: 'mixtape', label: 'Mixtapes' },
]

export function ReleaseFilters() {
  const [active, setActive] = useState('all')

  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((filter) => (
        <button
          key={filter.id}
          onClick={() => setActive(filter.id)}
          className={cn(
            'rounded-full px-4 py-2 text-sm font-medium transition-all',
            active === filter.id
              ? 'bg-foreground text-background'
              : 'bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground'
          )}
        >
          {filter.label}
        </button>
      ))}
    </div>
  )
}
