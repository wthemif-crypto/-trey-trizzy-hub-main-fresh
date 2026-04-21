'use client'

import { usePathname, useRouter } from 'next/navigation'
import { Bell, LogOut, Menu, Plus, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { AdminSidebarMobile } from '@/components/admin/admin-sidebar-mobile'

const pageTitles: Record<string, string> = {
  '/admin': 'Dashboard',
  '/admin/audience': 'Audience',
  '/admin/fans': 'Fans',
  '/admin/community': 'Community',
  '/admin/releases': 'Releases',
  '/admin/go-live': 'Go Live',
  '/admin/email': 'Email Studio',
  '/admin/email-blasts': 'Email Blasts',
  '/admin/content': 'Site Content',
  '/admin/posts': 'Posts',
  '/admin/banners': 'Popups & Banners',
  '/admin/analytics': 'Analytics',
  '/admin/seo': 'SEO & Search',
  '/admin/site-controls': 'Site Controls',
  '/admin/media': 'Media Library',
  '/admin/settings': 'Settings',
  '/admin/users': 'Admin Users',
  '/admin/videos': 'Videos',
  '/admin/gallery': 'Gallery',
  '/admin/merch': 'Merch',
  '/admin/shows': 'Shows',
}

export function AdminHeader() {
  const pathname = usePathname()
  const router = useRouter()
  const title = pageTitles[pathname || ''] || 'Admin'

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.push('/admin/login')
  }

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b border-border bg-card/80 px-4 backdrop-blur-sm md:px-6">
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-64 p-0">
          <SheetHeader className="sr-only">
            <SheetTitle>Admin navigation menu</SheetTitle>
          </SheetHeader>
          <AdminSidebarMobile />
        </SheetContent>
      </Sheet>

      <div className="flex-1">
        <h1 className="text-xl font-semibold">{title}</h1>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="hidden sm:flex">
          <Search className="h-5 w-5" />
          <span className="sr-only">Search</span>
        </Button>
        <Button variant="ghost" size="icon">
          <Bell className="h-5 w-5" />
          <span className="sr-only">Notifications</span>
        </Button>
        <Button size="sm" className="hidden gap-2 sm:flex">
          <Plus className="h-4 w-4" />
          New
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleLogout}
          className="text-muted-foreground hover:text-foreground"
        >
          <LogOut className="h-5 w-5" />
          <span className="sr-only">Logout</span>
        </Button>
      </div>
    </header>
  )
}
