'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  ArrowUpRight,
  BellRing,
  BookOpenText,
  Disc3,
  FileCog,
  FileText,
  Gauge,
  ImageIcon,
  LayoutDashboard,
  MailPlus,
  MessageSquareQuote,
  Music2,
  PanelTopOpen,
  SearchCheck,
  Settings2,
  ShieldCheck,
  Sparkles,
  Users,
  Video,
  Megaphone,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { ADMIN_NAV_GROUPS, resolveAdminPath } from '@/lib/admin-navigation'

const iconMap = {
  '/admin': LayoutDashboard,
  '/admin/audience': Users,
  '/admin/community': MessageSquareQuote,
  '/admin/email': MailPlus,
  '/admin/analytics': Gauge,
  '/admin/content': FileText,
  '/admin/releases': Disc3,
  '/admin/go-live': PanelTopOpen,
  '/admin/videos': Video,
  '/admin/media': ImageIcon,
  '/admin/banners': Megaphone,
  '/admin/site-controls': FileCog,
  '/admin/seo': SearchCheck,
  '/admin/settings': Settings2,
  '/admin/users': ShieldCheck,
  '/admin/posts': BookOpenText,
  '/admin/email-blasts': MailPlus,
  '/admin/fans': Users,
} as const

const mobileDockItems = [
  '/admin',
  '/admin/audience',
  '/admin/email',
  '/admin/analytics',
  '/admin/settings',
] as const

interface AdminSidebarProps {
  userRole?: string
}

export function AdminSidebar({ userRole = 'admin' }: AdminSidebarProps) {
  const pathname = usePathname()
  const activePath = resolveAdminPath(pathname)

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-50 hidden w-[19rem] flex-col border-r border-white/8 bg-[radial-gradient(circle_at_top,_rgba(167,127,255,0.16),_transparent_26%),linear-gradient(180deg,rgba(13,14,24,0.96),rgba(10,10,16,0.98))] shadow-[30px_0_80px_rgba(0,0,0,0.45)] md:flex">
        <div className="border-b border-white/8 px-6 py-6">
          <Link href="/admin" className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/25 bg-accent/12 shadow-[0_10px_30px_hsl(var(--accent)/0.15)]">
              <Music2 className="h-6 w-6 text-accent" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent/90">Trey Trizzy</p>
              <p className="text-xl font-semibold tracking-[-0.04em] text-foreground">Artist Command</p>
            </div>
          </Link>
          <div className="mt-5 rounded-2xl border border-white/8 bg-white/4 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Session</p>
                <p className="mt-1 text-sm font-medium text-foreground">Signed in as {userRole}</p>
              </div>
              <div className="rounded-full border border-emerald-500/25 bg-emerald-500/12 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
                Live
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
              <BellRing className="h-3.5 w-3.5 text-accent" />
              Priority controls for site, audience, and releases
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-6 overflow-y-auto px-4 py-6">
          {ADMIN_NAV_GROUPS.map((group) => (
            <div key={group.label} className="space-y-2">
              <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground/75">
                {group.label}
              </p>
              <div className="space-y-1.5">
                {group.items.map((item) => {
                  const Icon = iconMap[item.href as keyof typeof iconMap] ?? Sparkles
                  const isActive =
                    activePath === item.href ||
                    (item.href !== '/admin' && activePath?.startsWith(item.href))

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        'group flex items-start gap-3 rounded-2xl border px-3 py-3 transition-all',
                        isActive
                          ? 'border-accent/28 bg-accent/14 text-foreground shadow-[0_10px_30px_hsl(var(--accent)/0.12)]'
                          : 'border-transparent bg-transparent text-muted-foreground hover:border-white/8 hover:bg-white/5 hover:text-foreground',
                      )}
                    >
                      <div
                        className={cn(
                          'mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors',
                          isActive
                            ? 'border-accent/25 bg-accent/14 text-accent'
                            : 'border-white/8 bg-white/5 text-muted-foreground group-hover:text-accent',
                        )}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-sm font-medium">{item.label}</span>
                          {item.badge ? (
                            <span className="rounded-full border border-accent/20 bg-accent/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                              {item.badge}
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-1 text-xs leading-5 text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-white/8 px-4 py-4">
          <Link
            href="/"
            className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/4 px-4 py-3 text-sm font-medium text-foreground transition-all hover:border-accent/20 hover:bg-accent/10"
          >
            <span>View Live Site</span>
            <ArrowUpRight className="h-4 w-4 text-accent" />
          </Link>
        </div>
      </aside>

      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/8 bg-[linear-gradient(180deg,rgba(9,10,16,0.88),rgba(7,7,12,0.98))] px-2 pb-[calc(0.55rem+env(safe-area-inset-bottom,0px))] pt-2.5 shadow-[0_-24px_70px_rgba(0,0,0,0.42)] backdrop-blur-xl md:hidden">
        <div className="mb-2 flex items-center justify-between px-2">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent/80">
              Trey Trizzy
            </p>
            <p className="text-xs text-muted-foreground">Artist Command</p>
          </div>
          <div className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-300">
            Live
          </div>
        </div>

        <div className="grid grid-cols-5 gap-1">
          {mobileDockItems.map((href) => {
            const item = ADMIN_NAV_GROUPS.flatMap((group) => group.items).find((entry) => entry.href === href)
            if (!item) return null

            const Icon = iconMap[href] ?? Sparkles
            const isActive =
              activePath === item.href ||
              (item.href !== '/admin' && activePath?.startsWith(item.href))

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex flex-col items-center gap-1 rounded-2xl border px-2 py-2.5 text-center transition-all',
                  isActive
                    ? 'border-accent/24 bg-accent/14 text-accent shadow-[0_10px_24px_hsl(var(--accent)/0.12)]'
                    : 'border-transparent text-muted-foreground hover:border-white/8 hover:bg-white/5',
                )}
              >
                <div
                  className={cn(
                    'flex h-9 w-9 items-center justify-center rounded-xl border transition-all',
                    isActive
                      ? 'border-accent/25 bg-accent/14'
                      : 'border-white/8 bg-white/5',
                  )}
                >
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <span className="text-[10px] font-medium leading-none">
                  {item.shortLabel ?? item.label}
                </span>
              </Link>
            )
          })}
        </div>
      </nav>
    </>
  )
}
