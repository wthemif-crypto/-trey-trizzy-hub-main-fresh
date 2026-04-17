import { formatDuration } from '@/lib/data'

export function formatLongDate(date: Date) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

export function formatShortDate(date: Date) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

export function formatTrackCount(count: number) {
  return `${count} track${count === 1 ? '' : 's'}`
}

export function formatRuntime(seconds: number) {
  return formatDuration(seconds)
}

export function formatReleaseDateLabel(date: Date, variant: 'short' | 'long' = 'long') {
  return `Release date ${variant === 'short' ? formatShortDate(date) : formatLongDate(date)}`
}

export function formatVideoPublishedLabel(date: Date, variant: 'short' | 'long' = 'short') {
  return `Video published ${variant === 'short' ? formatShortDate(date) : formatLongDate(date)}`
}

export function formatRuntimeLabel(seconds: number) {
  return `Runtime ${formatRuntime(seconds)}`
}
