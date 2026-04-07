import { Skeleton } from '@/components/ui/skeleton'

export default function WatchLoading() {
  return (
    <div className="min-h-screen">
      {/* Hero video skeleton */}
      <Skeleton className="aspect-cinema w-full" />

      {/* Filters skeleton */}
      <div className="mt-8 md:mt-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-9 w-24 rounded-full" />
            ))}
          </div>
        </div>
      </div>

      {/* Grid skeleton */}
      <div className="mt-8 md:mt-12 pb-8">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-video rounded-xl" />
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
