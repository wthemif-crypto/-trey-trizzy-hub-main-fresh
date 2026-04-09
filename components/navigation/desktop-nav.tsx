'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Search, User, Settings, LogIn } from 'lucide-react'
import { useState } from 'react'
import { SearchModal } from '@/components/search/search-modal'
import { ThemeToggle } from '@/components/theme-toggle'

const navItems = [
  { label: 'Hub', href: '/' },
  { label: 'Listen', href: '/listen' },
  { label: 'Watch', href: '/watch' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Read', href: '/read' },
  { label: 'Merch', href: '/merch' },
  { label: 'About', href: '/about' },
]

export function DesktopNav() {
  const pathname = usePathname()
  const [searchOpen, setSearchOpen] = useState(false)
  
  // Hide on admin pages
  if (pathname?.startsWith('/admin')) return null

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 hidden md:block">
        <div className="glass-strong">
          <nav className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between">
              {/* Logo */}
              <Link 
                href="/" 
                className="text-xl font-bold tracking-tight transition-opacity hover:opacity-80"
              >
                <span className="font-serif italic">Trey Trizzy</span>
              </Link>

              {/* Navigation Links */}
              <div className="flex items-center gap-1">
                {navItems.map((item) => {
                  const isActive = pathname === item.href || 
                    (item.href !== '/' && pathname?.startsWith(item.href))
                  
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        'relative px-4 py-2 text-sm font-medium tracking-wide uppercase transition-all duration-300',
                        isActive 
                          ? 'text-foreground' 
                          : 'text-muted-foreground hover:text-foreground'
                      )}
                    >
                      {item.label}
                      {isActive && (
                        <span className="absolute bottom-0 left-1/2 h-px w-8 -translate-x-1/2 bg-accent" />
                      )}
                    </Link>
                  )
                })}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <button
                  onClick={() => setSearchOpen(true)}
                  className="flex h-10 w-10 items-center justify-center rounded-full liquid-pill"
                  aria-label="Search"
                >
                  <Search className="h-5 w-5" />
                </button>
                <Link
                  href="/fan-access"
                  className="flex h-10 w-10 items-center justify-center rounded-full liquid-pill"
                  aria-label="Fan Access"
                >
                  <User className="h-5 w-5" />
                </Link>
                <Link
                  href="/admin/login"
                  className="flex h-10 w-10 items-center justify-center rounded-full liquid-pill"
                  aria-label="Admin Login"
                >
                  <LogIn className="h-5 w-5" />
                </Link>
                <Link
                  href="/admin"
                  className="flex h-10 w-10 items-center justify-center rounded-full liquid-pill"
                  aria-label="Admin Dashboard"
                >
                  <Settings className="h-5 w-5" />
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
