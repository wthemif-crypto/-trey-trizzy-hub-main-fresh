import { getAdminSession } from '@/lib/admin-auth'
import { redirect } from 'next/navigation'
import { VideosPage } from '@/components/admin/videos-page'

export default async function VideosAdmin() {
  const session = await getAdminSession()
  if (!session) {
    redirect('/admin/login')
  }
  return <VideosPage />
}
