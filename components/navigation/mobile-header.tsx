'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Settings, Search, LogOut, Share2 } from 'lucide-react'
import { useState } from 'react'
import { HeaderStatBadge } from '@/components/navigation/header-stat-badge'
import { SearchModal } from '@/components/search/search-modal'
import { ThemeToggle } from '@/components/theme-toggle'
import { useAuthStatus } from '@/hooks/use-auth-status'

export function MobileHeader() {
  const pathname = usePathname()
  const router = useRouter()
  const [searchOpen, setSearchOpen] = useState(false)
  const { authReady, isAuthenticated, supabase } = useAuthStatus()

  const handleLogout = async () => {
    if (!supabase) {
      router.push('/')
      return
    }

    await supabase.auth.signOut()
    router.push('/')
  }

  if (pathname?.startsWith('/admin')) return null

  return (
    <>
      <header className="short-landscape-mobile-block fixed top-0 left-0 right-0 z-50 md:hidden">
        <div className="mobile-safe-header glass-strong">
          <nav className="px-3 py-3">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0 flex items-center gap-2 overflow-hidden">
                <Link
                  href="/"
                  className="flex-shrink-0 text-base font-bold tracking-tight transition-opacity hover:opacity-80"
                >
                  <span className="font-serif italic">Trey Trizzy</span>
                </Link>
                <HeaderStatBadge compact className="w-[132px] flex-shrink-0" />
              </div>

              <div className="flex flex-shrink-0 items-center gap-1">
                <ThemeToggle className="h-8 w-8" />

                <button
                  onClick={() => setSearchOpen(true)}
                  className="flex h-8 w-8 items-center justify-center rounded-full liquid-pill"
                  aria-label="Search"
                >
                  <Search className="h-3.5 w-3.5" />
                </button>

                <button
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: 'Trey Trizzy',
                        text: 'Check out Trey Trizzy - listen, watch, and join Fan Access.',
                        url: window.location.href,
                      }).catch(() => {
                        navigator.clipboard.writeText(window.location.href)
                      })
                    } else {
                      navigator.clipboard.writeText(window.location.href)
                    }
                  }}
                  className="flex h-8 w-8 items-center justify-center rounded-full liquid-pill"
                  aria-label="Share site"
                >
                  <Share2 className="h-4 w-4" />
                </button>

                {authReady &&
                  (isAuthenticated ? (
                    <button
                      onClick={handleLogout}
                      className="inline-flex h-8 items-center gap-1 rounded-full bg-accent px-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-foreground transition-all duration-300 hover:opacity-90 active:scale-[0.98]"
                      aria-label="Log out"
                    >
                      <LogOut className="h-3 w-3" />
                      <span>Log out</span>
                    </button>
                  ) : (
                    <>
                      <Link
                        href="/auth/login"
                        className="inline-flex h-8 items-center rounded-full px-2.5 text-[10px] font-medium uppercase tracking-[0.16em] liquid-pill"
                      >
                        Login
                      </Link>

                      <Link
                        href="/auth/sign-up"
                        className="inline-flex h-8 items-center rounded-full bg-foreground px-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-background transition-all duration-300 hover:opacity-90 active:scale-[0.98]"
                      >
                        Sign up
                      </Link>
                    </>
                  ))}

                <Link
                  href="/admin/login"
                  className="hidden h-9 w-9 items-center justify-center rounded-full liquid-pill sm:flex"
                  aria-label="Admin Login"
                >
                  <Settings className="h-4 w-4" />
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
