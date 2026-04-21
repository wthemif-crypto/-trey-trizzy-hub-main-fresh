'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  ArrowUpRight,
  BookOpenText,
  Disc3,
  FileCog,
  FileText,
  Gauge,
  ImageIcon,
  LayoutDashboard,
  MailPlus,
  MessageSquareQuote,
  Megaphone,
  Music2,
  PanelTopOpen,
  SearchCheck,
  Settings2,
  ShieldCheck,
  Sparkles,
  Users,
  Video,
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

export function AdminSidebarMobile() {
  const pathname = usePathname()
  const activePath = resolveAdminPath(pathname)

  return (
    <div className="flex h-full flex-col bg-[radial-gradient(circle_at_top,_rgba(167,127,255,0.18),_transparent_28%),linear-gradient(180deg,rgba(13,14,24,0.98),rgba(8,8,14,1))] text-foreground">
      <div className="border-b border-white/8 px-6 py-6">
        <Link href="/admin" className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/30 bg-accent/12">
            <Music2 className="h-6 w-6 text-accent" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent/90">Trey Trizzy</p>
            <p className="text-xl font-semibold tracking-[-0.04em]">Artist Command</p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-4 py-5">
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
                      'flex items-start gap-3 rounded-2xl border px-3 py-3 transition-all',
                      isActive
                        ? 'border-accent/28 bg-accent/14 text-foreground'
                        : 'border-transparent text-muted-foreground hover:border-white/8 hover:bg-white/5 hover:text-foreground',
                    )}
                  >
                    <div
                      className={cn(
                        'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border',
                        isActive
                          ? 'border-accent/25 bg-accent/14 text-accent'
                          : 'border-white/8 bg-white/5 text-muted-foreground',
                      )}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">{item.label}</span>
                        {item.badge ? (
                          <span className="rounded-full border border-accent/20 bg-accent/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                            {item.badge}
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 text-xs leading-5 text-muted-foreground">{item.description}</p>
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
    </div>
  )
}
