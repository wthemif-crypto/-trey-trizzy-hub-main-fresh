'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Crown, Search, Settings, LogOut } from 'lucide-react'
import { useMemo, useState } from 'react'
import { SearchModal } from '@/components/search/search-modal'
import { HeaderStatBadge } from '@/components/navigation/header-stat-badge'
import { ThemeToggle } from '@/components/theme-toggle'
import { ShareButton } from '@/components/ui/share-button'
import { useAuthStatus } from '@/hooks/use-auth-status'
import { shouldHideAppShell } from '@/lib/shell-visibility'

const baseNavItems = [
  { label: 'Hub', href: '/' },
  { label: 'The Consultation', href: '/the-consultation', isPremiere: true },
  { label: 'Latest', href: '/latest' },
  { label: 'Listen', href: '/listen' },
  { label: 'Watch', href: '/watch' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Read', href: '/read' },
  { label: 'Merch', href: '/merch' },
  { label: 'About', href: '/about' },
]

export function DesktopNav() {
  const pathname = usePathname()
  const router = useRouter()
  const [searchOpen, setSearchOpen] = useState(false)
  const { authReady, isAuthenticated, supabase } = useAuthStatus()

  const navItems = useMemo(() => {
    if (!isAuthenticated) return baseNavItems
    return [...baseNavItems, { label: 'Fan Hub', href: '/fan-hub' }]
  }, [isAuthenticated])

  const handleLogout = async () => {
    if (!supabase) {
      router.push('/')
      return
    }

    await supabase.auth.signOut()
    router.push('/')
  }

  if (pathname?.startsWith('/admin') || shouldHideAppShell(pathname)) return null

  return (
    <>
      <header className="short-landscape-hide fixed left-0 right-0 top-0 z-50 hidden md:block">
        <div className="glass-strong">
          <nav className="w-full px-6 xl:px-10 2xl:px-14">
            <div className="grid min-h-[4.5rem] grid-cols-[minmax(340px,1fr)_auto_minmax(240px,1fr)] items-center gap-4 py-3 xl:grid-cols-[minmax(400px,1fr)_auto_minmax(300px,1fr)] xl:gap-6">
              <div className="flex min-w-0 items-center gap-3">
                <Link
                  href="/"
                  className="block flex-shrink-0 text-lg font-bold tracking-tight transition-opacity hover:opacity-80 xl:text-xl"
                >
                  <span className="font-serif italic">Trey Trizzy</span>
                </Link>
                <HeaderStatBadge className="hidden lg:grid lg:w-[220px] xl:w-[236px]" />
              </div>

              <div className="min-w-0 px-1">
                <div className="scrollbar-hide flex max-w-full flex-nowrap items-center justify-start gap-1.5 overflow-x-auto rounded-full border border-white/10 bg-background/60 p-1.5 shadow-sm shadow-black/10">
                  {navItems.map((item) => {
                    const isActive =
                      pathname === item.href ||
                      (item.href !== '/' && pathname?.startsWith(item.href))
                    const isPremiere = 'isPremiere' in item && item.isPremiere

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                          'rounded-full px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-all duration-300 xl:px-4',
                          isActive
                            ? 'bg-white/10 text-foreground shadow-sm shadow-black/10'
                            : isPremiere
                              ? 'border border-gold/35 bg-gradient-to-r from-gold/18 via-amber/12 to-gold/18 text-gold shadow-[0_0_24px_rgba(179,137,58,0.18)]'
                              : 'text-muted-foreground hover:bg-white/5 hover:text-foreground'
                        )}
                      >
                        {isPremiere && <Crown className="mr-1.5 inline-block h-3 w-3" />}
                        {item.label}
                      </Link>
                    )
                  })}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2">
                <ThemeToggle className="h-9 w-9" />

                <button
                  onClick={() => setSearchOpen(true)}
                  className="flex h-9 w-9 items-center justify-center rounded-full liquid-pill"
                  aria-label="Search"
                >
                  <Search className="h-4.5 w-4.5" />
                </button>

                <ShareButton
                  label="Share"
                  className="hidden h-9 px-3 py-0 md:inline-flex"
                />

                {authReady &&
                  (isAuthenticated ? (
                    <button
                      onClick={handleLogout}
                      className="inline-flex h-9 items-center gap-2 rounded-full bg-accent px-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-foreground transition-all duration-300 hover:scale-[1.02] hover:shadow-md-dark active:scale-[0.98]"
                      aria-label="Log out"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Log out</span>
                    </button>
                  ) : (
                    <>
                      <Link
                        href="/fan-access"
                        className="hidden xl:inline-flex h-9 items-center rounded-full px-3 text-[11px] font-medium uppercase tracking-[0.18em] liquid-pill"
                      >
                        Fan Access
                      </Link>

                      <Link
                        href="/auth/login"
                        className="inline-flex h-9 items-center rounded-full px-3 text-[11px] font-medium uppercase tracking-[0.18em] liquid-pill"
                      >
                        Login
                      </Link>

                      <Link
                        href="/auth/sign-up"
                        className="inline-flex h-9 items-center rounded-full bg-foreground px-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-background transition-all duration-300 hover:scale-[1.02] hover:opacity-90 active:scale-[0.98]"
                      >
                        Sign up
                      </Link>
                    </>
                  ))}

                <Link
                  href="/admin"
                  className="hidden h-9 w-9 items-center justify-center rounded-full liquid-pill 2xl:flex"
                  aria-label="Admin Dashboard"
                >
                  <Settings className="h-4.5 w-4.5" />
                </Link>
              </div>
            </div>
          </nav>
        </div>
      </header>

      <SearchModal open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  )
}
