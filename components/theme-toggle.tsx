'use client'

import * as React from 'react'
import { useTheme } from '@/components/theme-provider'
import { Sun, Moon } from 'lucide-react'
import { cn } from '@/lib/utils'

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <button
        className={cn(
          'relative flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300',
          'liquid-pill',
          className
        )}
        aria-label="Toggle theme"
      >
        <span className="h-5 w-5 animate-pulse rounded-full bg-muted" />
      </button>
    )
  }

  const isDark = resolvedTheme === 'dark'

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className={cn(
        'group relative flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300',
        'liquid-pill hover:scale-105',
        className
      )}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {/* Glow effect on hover */}
      <span 
        className={cn(
          'absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100',
          isDark ? 'bg-amber-400/10' : 'bg-indigo-400/10'
        )} 
      />
      
      {/* Icons with smooth transition */}
      <span className="relative flex items-center justify-center">
        <Sun 
          className={cn(
            'absolute h-5 w-5 transition-all duration-500',
            isDark 
              ? 'rotate-90 scale-0 opacity-0' 
              : 'rotate-0 scale-100 opacity-100 text-amber-500'
          )} 
        />
        <Moon 
          className={cn(
            'absolute h-5 w-5 transition-all duration-500',
            isDark 
              ? 'rotate-0 scale-100 opacity-100 text-indigo-300' 
              : '-rotate-90 scale-0 opacity-0'
          )} 
        />
      </span>
    </button>
  )
}

export function ThemeToggleExpanded({ className }: { className?: string }) {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className={cn('flex gap-2 p-1 liquid-pill', className)}>
        <span className="h-8 w-20 animate-pulse rounded-full bg-muted" />
        <span className="h-8 w-20 animate-pulse rounded-full bg-muted" />
      </div>
    )
  }

  const isDark = resolvedTheme === 'dark'

  return (
    <div className={cn('flex gap-1 p-1 liquid-pill', className)}>
      <button
        onClick={() => setTheme('light')}
        className={cn(
          'flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300',
          !isDark 
            ? 'bg-background text-foreground shadow-sm-liquid' 
            : 'text-muted-foreground hover:text-foreground'
        )}
        aria-label="Light mode"
      >
        <Sun className={cn('h-4 w-4', !isDark && 'text-amber-500')} />
        <span>Light</span>
      </button>
      <button
        onClick={() => setTheme('dark')}
        className={cn(
          'flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300',
          isDark 
            ? 'bg-background text-foreground shadow-sm-liquid' 
            : 'text-muted-foreground hover:text-foreground'
        )}
        aria-label="Dark mode"
      >
        <Moon className={cn('h-4 w-4', isDark && 'text-indigo-300')} />
        <span>Dark</span>
      </button>
    </div>
  )
}
