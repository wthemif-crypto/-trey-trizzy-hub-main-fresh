'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Home, Headphones, Play, BookOpen, User } from 'lucide-react'

const navItems = [
  { label: 'Hub', href: '/', icon: Home },
  { label: 'Listen', href: '/listen', icon: Headphones },
  { label: 'Watch', href: '/watch', icon: Play },
  { label: 'Read', href: '/read', icon: BookOpen },
  { label: 'Profile', href: '/about', icon: User },
]

export function MobileNav() {
  const pathname = usePathname()
  
  // Hide on admin pages
  if (pathname?.startsWith('/admin')) return null

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      <div className="glass-strong safe-area-bottom">
        <div className="flex items-center justify-around px-2 py-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href || 
              (item.href !== '/' && pathname?.startsWith(item.href))

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex flex-col items-center gap-1 px-3 py-2 transition-all duration-300',
                  isActive 
                    ? 'text-foreground' 
                    : 'text-muted-foreground'
                )}
              >
                <div className={cn(
                  'relative flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300',
                  isActive && 'bg-accent/20'
                )}>
                  <Icon className={cn(
                    'h-5 w-5 transition-transform duration-300',
                    isActive && 'scale-110'
                  )} />
                  {isActive && (
                    <span className="absolute -bottom-1 h-1 w-1 rounded-full bg-accent" />
                  )}
                </div>
                <span className={cn(
                  'text-[10px] font-medium uppercase tracking-wider',
                  isActive ? 'opacity-100' : 'opacity-70'
                )}>
                  {item.label}
                </span>
              </Link>
            )
          })}
        </div>
      </div>
      
      {/* Safe area padding for notched devices */}
      <style jsx>{`
        .safe-area-bottom {
          padding-bottom: env(safe-area-inset-bottom, 0);
        }
      `}</style>
    </nav>
  )
}
