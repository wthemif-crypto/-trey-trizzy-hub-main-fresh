'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Settings, Search, LogOut, Share2, Sparkles, Menu, User, UserPlus, Crown } from 'lucide-react'
import { useState } from 'react'
import { SearchModal } from '@/components/search/search-modal'
import { ThemeToggle } from '@/components/theme-toggle'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useAuthStatus } from '@/hooks/use-auth-status'
import { shouldHideAppShell } from '@/lib/shell-visibility'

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

  if (pathname?.startsWith('/admin') || shouldHideAppShell(pathname)) return null

  return (
    <>
      <header className="short-landscape-mobile-block sticky top-0 z-50 md:hidden">
        <div className="mobile-safe-header glass-strong">
          <nav className="px-2.5 py-2">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0 flex-1">
                <Link
                  href="/"
                  className="block text-[1.05rem] font-bold tracking-tight transition-opacity hover:opacity-80"
                >
                  <span className="font-serif italic">Trey Trizzy</span>
                </Link>
                <p className="mt-0.5 truncate text-[9px] font-medium uppercase tracking-[0.2em] text-muted-foreground/75">
                  The Consultation premiere live
                </p>
              </div>

              <div className="flex flex-shrink-0 items-center gap-1.5">
                <ThemeToggle className="h-9 w-9" />

                <button
                  onClick={() => setSearchOpen(true)}
                  className="flex h-9 w-9 items-center justify-center rounded-full liquid-pill"
                  aria-label="Search"
                >
                  <Search className="h-4 w-4" />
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
                  className="flex h-9 w-9 items-center justify-center rounded-full liquid-pill"
                  aria-label="Share site"
                >
                  <Share2 className="h-4 w-4" />
                </button>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      className="flex h-9 w-9 items-center justify-center rounded-full liquid-pill"
                      aria-label="Open site menu"
                    >
                      <Menu className="h-4 w-4" />
                    </button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    align="end"
                    sideOffset={10}
                    className="w-56 rounded-3xl border-white/10 bg-background/95 p-2 shadow-2xl shadow-black/40 backdrop-blur-xl"
                  >
                    <DropdownMenuLabel className="px-3 pb-2 pt-1 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                      Quick access
                    </DropdownMenuLabel>

                    <DropdownMenuItem asChild className="rounded-2xl px-3 py-2.5">
                      <Link href="/the-consultation">
                        <Crown className="h-4 w-4 text-gold" />
                        <span>The Consultation</span>
                      </Link>
                    </DropdownMenuItem>

                    <DropdownMenuSeparator className="bg-white/10" />

                    {authReady && (
                      <>
                        {isAuthenticated ? (
                          <>
                            <DropdownMenuItem asChild className="rounded-2xl px-3 py-2.5">
                              <Link href="/fan-hub">
                                <Sparkles className="h-4 w-4" />
                                <span>Fan Hub</span>
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onSelect={(event) => {
                                event.preventDefault()
                                void handleLogout()
                              }}
                              className="rounded-2xl px-3 py-2.5"
                            >
                              <LogOut className="h-4 w-4" />
                              <span>Log out</span>
                            </DropdownMenuItem>
                          </>
                        ) : (
                          <>
                            <DropdownMenuItem asChild className="rounded-2xl px-3 py-2.5">
                              <Link href="/auth/login">
                                <User className="h-4 w-4" />
                                <span>Login</span>
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild className="rounded-2xl px-3 py-2.5">
                              <Link href="/auth/sign-up">
                                <UserPlus className="h-4 w-4" />
                                <span>Sign up</span>
                              </Link>
                            </DropdownMenuItem>
                          </>
                        )}
                        <DropdownMenuSeparator className="bg-white/10" />
                      </>
                    )}

                    <DropdownMenuItem asChild className="rounded-2xl px-3 py-2.5">
                      <Link href="/fan-access">
                        <Sparkles className="h-4 w-4" />
                        <span>Fan Access</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild className="rounded-2xl px-3 py-2.5">
                      <Link href="/admin/login">
                        <Settings className="h-4 w-4" />
                        <span>Admin Login</span>
                      </Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </nav>
        </div>
      </header>

      <SearchModal open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  )
}
