'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Home, Headphones, Newspaper, Play, Image, Info, Sparkles } from 'lucide-react'
import { useMemo } from 'react'
import { useAuthStatus } from '@/hooks/use-auth-status'

const baseNavItems = [
  { label: 'Hub', href: '/', icon: Home },
  { label: 'Latest', href: '/latest', icon: Newspaper },
  { label: 'Listen', href: '/listen', icon: Headphones },
  { label: 'Watch', href: '/watch', icon: Play },
  { label: 'Gallery', href: '/gallery', icon: Image },
  { label: 'About', href: '/about', icon: Info },
]

export function MobileNav() {
  const pathname = usePathname()
  const { authReady, isAuthenticated } = useAuthStatus()

  const navItems = useMemo(() => {
    if (!isAuthenticated) return baseNavItems
    return [
      ...baseNavItems,
      { label: 'Fan Hub', href: '/fan-hub', icon: Sparkles },
    ]
  }, [isAuthenticated])

  if (pathname?.startsWith('/admin')) return null
  if (!authReady) return null

  return (
    <nav className="short-landscape-mobile-block fixed bottom-0 left-0 right-0 z-50 md:hidden">
      <div className="mobile-safe-nav glass-strong">
        <div className="flex items-center justify-between px-1 py-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive =
              pathname === item.href ||
              (item.href !== '/' && pathname?.startsWith(item.href))

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex min-w-0 flex-1 flex-col items-center gap-1 px-1 py-2 transition-all duration-300',
                  isActive ? 'text-foreground' : 'text-foreground/60'
                )}
              >
                <div
                  className={cn(
                    'relative flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300',
                    isActive && 'bg-accent/20'
                  )}
                >
                  <Icon
                    className={cn(
                      'h-5 w-5 transition-transform duration-300',
                      isActive && 'scale-110'
                    )}
                  />
                  {isActive && (
                    <span className="absolute -bottom-1 h-1 w-1 rounded-full bg-accent" />
                  )}
                </div>
                <span
                  className={cn(
                    'max-w-full truncate text-[9px] font-medium uppercase tracking-[0.16em]',
                    isActive ? 'opacity-100' : 'opacity-70'
                  )}
                >
                  {item.label}
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
