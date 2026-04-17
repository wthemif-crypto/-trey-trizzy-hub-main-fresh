'use client'

import { cn } from '@/lib/utils'
import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'

interface FilterOption {
  id: string
  label: string
}

interface PostFiltersProps {
  activeFilter: string
  onFilterChange: (filterId: string) => void
  searchQuery: string
  onSearchChange: (value: string) => void
  filterOptions: FilterOption[]
}

export function PostFilters({
  activeFilter,
  onFilterChange,
  searchQuery,
  onSearchChange,
  filterOptions,
}: PostFiltersProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      {/* Category filters */}
      <div className="scrollbar-hide -mx-6 flex gap-2 overflow-x-auto px-6 pb-2 md:mx-0 md:px-0 md:pb-0">
        {filterOptions.map((filter) => (
          <button
            key={filter.id}
            onClick={() => onFilterChange(filter.id)}
            className={cn(
              'whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all',
              activeFilter === filter.id
                ? 'bg-foreground text-background'
                : 'bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground'
            )}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative max-w-xl">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search stories, releases, or themes..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="h-10 w-full rounded-full border-border/50 bg-secondary pl-10 pr-4"
        />
      </div>
    </div>
  )
}
