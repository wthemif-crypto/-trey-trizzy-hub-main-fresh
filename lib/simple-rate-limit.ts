import 'server-only'

const buckets = new Map<string, number[]>()

function prune(now: number, windowMs: number) {
  for (const [key, timestamps] of buckets.entries()) {
    const fresh = timestamps.filter((timestamp) => now - timestamp < windowMs)

    if (fresh.length === 0) {
      buckets.delete(key)
    } else {
      buckets.set(key, fresh)
    }
  }
}

export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now()
  prune(now, windowMs)

  const timestamps = buckets.get(key) ?? []
  const fresh = timestamps.filter((timestamp) => now - timestamp < windowMs)

  if (fresh.length >= limit) {
    buckets.set(key, fresh)
    return false
  }

  fresh.push(now)
  buckets.set(key, fresh)
  return true
}
