'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Bell, LogOut, Menu, Search, Send, SlidersHorizontal, UploadCloud } from 'lucide-react'
import { AdminSidebarMobile } from '@/components/admin/admin-sidebar-mobile'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { getAdminPageMeta } from '@/lib/admin-navigation'

export function AdminTopbar() {
  const pathname = usePathname()
  const router = useRouter()
  const meta = getAdminPageMeta(pathname)

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.push('/admin/login')
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-[linear-gradient(180deg,rgba(8,8,14,0.92),rgba(10,11,18,0.86))] shadow-[0_20px_50px_rgba(0,0,0,0.18)] backdrop-blur-xl">
      <div className="px-4 py-3 md:px-6 md:py-4 lg:px-8">
        <div className="flex items-center justify-between gap-3 md:hidden">
          <div className="flex min-w-0 items-center gap-3">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="h-10 w-10 rounded-2xl border border-white/8 bg-white/5 md:hidden">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[21rem] border-r border-white/8 p-0">
                <SheetHeader className="sr-only">
                  <SheetTitle>Admin navigation menu</SheetTitle>
                </SheetHeader>
                <AdminSidebarMobile />
              </SheetContent>
            </Sheet>

            <div className="min-w-0">
              <p className="truncate text-[10px] font-semibold uppercase tracking-[0.2em] text-accent/85">
                Artist Operations
              </p>
              <h1 className="truncate text-base font-semibold tracking-[-0.04em] text-foreground">
                {meta.label}
              </h1>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <div className="inline-flex items-center rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-300">
              Site Live
            </div>
            <Button variant="ghost" size="icon" className="h-10 w-10 rounded-2xl border border-white/8 bg-white/5">
              <Bell className="h-4 w-4" />
              <span className="sr-only">Notifications</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleLogout}
              className="h-10 w-10 rounded-2xl border border-white/8 bg-white/5 text-muted-foreground hover:text-foreground"
            >
              <LogOut className="h-4 w-4" />
              <span className="sr-only">Logout</span>
            </Button>
          </div>
        </div>

        <div className="hidden flex-col gap-3 md:flex">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-1.5">
              <div className="inline-flex w-fit items-center rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent sm:text-xs sm:tracking-[0.22em]">
                Artist Operations
              </div>
              <div className="space-y-1">
                <h1 className="text-[1.7rem] font-semibold tracking-[-0.05em] text-foreground md:text-2xl">
                  {meta.label}
                </h1>
                <p className="max-w-2xl text-sm leading-5 text-muted-foreground md:leading-6">
                  {meta.description}
                </p>
              </div>
            </div>

            <div className="hidden items-center gap-2 lg:flex">
              <Link href="/admin/email-blasts">
                <Button className="gap-2 rounded-full bg-accent px-4 text-accent-foreground shadow-[0_10px_24px_hsl(var(--accent)/0.22)]">
                  <Send className="h-4 w-4" />
                  Send Blast
                </Button>
              </Link>
              <Link href="/admin/media">
                <Button variant="outline" className="gap-2 rounded-full border-white/10 bg-white/5">
                  <UploadCloud className="h-4 w-4" />
                  Upload Media
                </Button>
              </Link>
              <Link href="/admin/site-controls">
                <Button variant="outline" className="gap-2 rounded-full border-white/10 bg-white/5">
                  <SlidersHorizontal className="h-4 w-4" />
                  Site Controls
                </Button>
              </Link>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2.5">
            <button
              type="button"
              className="flex w-full max-w-md items-center gap-3 rounded-2xl border border-white/8 bg-white/4 px-4 py-3 text-left text-sm text-muted-foreground transition-colors hover:border-accent/18 hover:bg-white/6"
            >
              <Search className="h-4 w-4 text-accent" />
              Search sections, releases, campaigns, and settings
            </button>

            <div className="flex items-center gap-2">
              <div className="inline-flex items-center rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-300 sm:text-[11px]">
                Site Live
              </div>
              <Button variant="ghost" size="icon" className="rounded-full border border-white/8 bg-white/5">
                <Bell className="h-4 w-4" />
                <span className="sr-only">Notifications</span>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleLogout}
                className="rounded-full border border-white/8 bg-white/5 text-muted-foreground hover:text-foreground"
              >
                <LogOut className="h-4 w-4" />
                <span className="sr-only">Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
