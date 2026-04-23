'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Crown, Home, Headphones, Newspaper, Play, Image, Info, Sparkles } from 'lucide-react'
import { useEffect, useMemo, useRef } from 'react'
import { useAuthStatus } from '@/hooks/use-auth-status'
import { shouldHideAppShell } from '@/lib/shell-visibility'

const baseNavItems = [
  { label: 'Hub', href: '/', icon: Home },
  { label: 'The Consultation', href: '/the-consultation', icon: Crown, isPremiere: true },
  { label: 'Latest', href: '/latest', icon: Newspaper },
  { label: 'Listen', href: '/listen', icon: Headphones },
  { label: 'Watch', href: '/watch', icon: Play },
  { label: 'Gallery', href: '/gallery', icon: Image },
  { label: 'About', href: '/about', icon: Info },
]

export function MobileNav() {
  const pathname = usePathname()
  const { authReady, isAuthenticated } = useAuthStatus()
  const navRef = useRef<HTMLElement | null>(null)

  const navItems = useMemo(() => {
    if (!isAuthenticated) return baseNavItems
    return [
      ...baseNavItems,
      { label: 'Fan Hub', href: '/fan-hub', icon: Sparkles },
    ]
  }, [isAuthenticated])

  useEffect(() => {
    const root = document.documentElement
    const setNavHeight = (height: number) => {
      root.style.setProperty('--mobile-nav-height', `${height}px`)
    }

    if (!authReady || pathname?.startsWith('/admin') || shouldHideAppShell(pathname)) {
      setNavHeight(0)
      return () => setNavHeight(0)
    }

    const node = navRef.current

    if (!node) {
      setNavHeight(0)
      return () => setNavHeight(0)
    }

    const updateHeight = () => {
      setNavHeight(node.getBoundingClientRect().height)
    }

    updateHeight()

    const observer = new ResizeObserver(updateHeight)
    observer.observe(node)
    window.addEventListener('resize', updateHeight)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', updateHeight)
      setNavHeight(0)
    }
  }, [authReady, isAuthenticated, pathname])

  if (pathname?.startsWith('/admin') || shouldHideAppShell(pathname)) return null
  if (!authReady) return null

  return (
    <nav ref={navRef} className="short-landscape-mobile-block fixed bottom-0 left-0 right-0 z-50 md:hidden">
      <div className="mobile-safe-nav glass-strong">
        <div className="flex items-center justify-between gap-0.5 px-1.5 py-2.5">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive =
              pathname === item.href ||
              (item.href !== '/' && pathname?.startsWith(item.href))
            const isPremiere = 'isPremiere' in item && item.isPremiere

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex min-w-0 flex-1 flex-col items-center gap-1.5 px-0.5 py-1.5 transition-all duration-300',
                  isActive ? 'text-foreground' : isPremiere ? 'text-gold' : 'text-foreground/60'
                )}
              >
                <div
                  className={cn(
                    'relative flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300',
                    isActive && 'bg-accent/18 shadow-[0_8px_24px_rgba(132,92,255,0.18)]',
                    isPremiere && !isActive && 'border border-gold/30 bg-gold/15 shadow-[0_0_24px_rgba(179,137,58,0.18)]'
                  )}
                >
                  <Icon
                    className={cn(
                      'h-[1.15rem] w-[1.15rem] transition-transform duration-300',
                      isActive && 'scale-110'
                    )}
                  />
                  {isActive && (
                    <span className="absolute -bottom-1 h-1 w-1 rounded-full bg-accent" />
                  )}
                  {isPremiere && !isActive && (
                    <span className="absolute -bottom-1 h-1 w-1 rounded-full bg-gold" />
                  )}
                </div>
                <span
                  className={cn(
                    'max-w-full truncate text-[8px] font-medium uppercase tracking-[0.12em]',
                    isActive ? 'opacity-100' : isPremiere ? 'text-gold opacity-100' : 'opacity-70'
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
