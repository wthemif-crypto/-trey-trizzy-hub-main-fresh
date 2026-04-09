import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { AdminSidebar } from '@/components/admin/admin-sidebar'
import { AdminHeader } from '@/components/admin/admin-header'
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
  // If user is not logged in, show a minimal layout for the login page
  if (!session) {
    return <>{children}</>
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <AdminSidebar userRole={adminUser.role} />
      
      {/* Main Content */}
      <div className="flex flex-1 flex-col md:ml-64">
        <AdminHeader user={user} />
        <main className="flex-1 p-4 md:p-6 lg:p-8 pb-20 md:pb-8">
          {children}
        </main>
      </div>
    </div>
  )
}
