import { getAdminSession } from '@/lib/admin-auth'
import { redirect } from 'next/navigation'
import { ReleasesPage } from '@/components/admin/releases-page'

export default async function ReleasesAdmin() {
  const session = await getAdminSession()
  if (!session) {
    redirect('/admin/login')
  }
  return <ReleasesPage />
}
