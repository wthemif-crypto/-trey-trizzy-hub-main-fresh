'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { User, Settings, Search } from 'lucide-react'
import { useState } from 'react'
import { SearchModal } from '@/components/search/search-modal'
import { ThemeToggle } from '@/components/theme-toggle'

export function MobileHeader() {
  const pathname = usePathname()
  const [searchOpen, setSearchOpen] = useState(false)
  
  // Hide on admin pages
  if (pathname?.startsWith('/admin')) return null

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 md:hidden">
        <div className="glass-strong">
          <nav className="px-4 py-3">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <Link 
                href="/" 
                className="text-lg font-bold tracking-tight transition-opacity hover:opacity-80"
              >
                <span className="font-serif italic">Trey Trizzy</span>
              </Link>

              {/* Actions */}
              <div className="flex items-center gap-1">
                <ThemeToggle />
                <button
                  onClick={() => setSearchOpen(true)}
                  className="flex h-9 w-9 items-center justify-center rounded-full liquid-pill"
                  aria-label="Search"
                >
                  <Search className="h-4 w-4" />
                </button>
                <Link
                  href="/auth/login"
                  className="flex h-9 w-9 items-center justify-center rounded-full liquid-pill"
                  aria-label="User Login"
                >
                  <User className="h-4 w-4" />
                </Link>
                <Link
                  href="/admin/login"
                  className="flex h-9 w-9 items-center justify-center rounded-full liquid-pill"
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
