import { getAdminSession } from '@/lib/admin-auth'
import { redirect } from 'next/navigation'
import { ContentPage } from '@/components/admin/content-page'

export default async function AdminContentPage() {
  const session = await getAdminSession()
  if (!session) {
    redirect('/admin/login')
  }
  return <ContentPage />
}
