'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

const filters = [
  { id: 'all', label: 'All' },
  { id: 'music_video', label: 'Music Videos' },
  { id: 'promo', label: 'Promos' },
  { id: 'behind_the_scenes', label: 'Behind the Scenes' },
  { id: 'visualizer', label: 'Visualizers' },
  { id: 'interview', label: 'Interviews' },
]

export function VideoFilters() {
  const [active, setActive] = useState('all')

  return (
    <div className="scrollbar-hide -mx-6 flex gap-2 overflow-x-auto px-6 pb-2">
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
  )
}
