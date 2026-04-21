import type { Metadata } from 'next'
import { AdminShell } from '@/components/admin/admin-shell'
import { getAdminSession } from '@/lib/admin-auth'

export const metadata: Metadata = {
  title: {
    default: 'Admin Panel',
    template: '%s | Admin - Trey Trizzy',
  },
  robots: {
    index: false,
    follow: false,
  },
}

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getAdminSession()

  // Allow access to login page without auth
  // For other admin pages, redirect to login if not authenticated
  // Note: We check the path in the page itself for the login page

  return (
    <AdminLayoutContent session={session}>
      {children}
    </AdminLayoutContent>
  )
}

function AdminLayoutContent({
  children,
  session,
}: {
  children: React.ReactNode
  session: { id: string; username: string } | null
}) {
  if (!session) {
    return <>{children}</>
  }

  return (
    <AdminShell userRole="admin">{children}</AdminShell>
  )
}
