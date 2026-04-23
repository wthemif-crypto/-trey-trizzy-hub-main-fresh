'use client'

import type { ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { AdminSidebar } from '@/components/admin/admin-sidebar'
import { AdminTopbar } from '@/components/admin/admin-topbar'

export function AdminShell({
  children,
  userRole = 'admin',
}: {
  children: ReactNode
  userRole?: string
}) {
  const pathname = usePathname()

  if (pathname === '/admin/login') {
    return <>{children}</>
  }

  return (
    <div className="relative flex min-h-[100dvh] overflow-x-clip bg-[radial-gradient(circle_at_top,_rgba(167,127,255,0.14),_transparent_22%),radial-gradient(circle_at_bottom_right,_rgba(77,151,255,0.08),_transparent_24%),linear-gradient(180deg,#090a10_0%,#0d0f18_100%)] text-foreground">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),transparent_18%,transparent_82%,rgba(255,255,255,0.01))]" />
      <AdminSidebar userRole={userRole} />
      <div className="relative flex min-w-0 flex-1 flex-col overflow-x-clip md:ml-[19rem]">
        <AdminTopbar />
        <main className="min-w-0 flex-1 overflow-x-clip pb-[calc(5.35rem+env(safe-area-inset-bottom,0px))] pt-6 sm:pt-6 md:px-6 md:pb-10 md:pt-5 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  )
}
