import { Skeleton } from '@/components/ui/skeleton'

export default function ReadLoading() {
  return (
    <div className="min-h-screen">
      {/* Header skeleton */}
      <div className="pt-24 md:pt-32">
        <div className="mx-auto max-w-7xl px-6">
          <Skeleton className="h-12 w-32 sm:h-14 sm:w-40" />
          <Skeleton className="mt-4 h-6 w-80" />
        </div>
      </div>

      {/* Filters skeleton */}
      <div className="mt-8 md:mt-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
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
              <div key={i} className="space-y-4">
                <Skeleton className="aspect-video rounded-xl" />
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
