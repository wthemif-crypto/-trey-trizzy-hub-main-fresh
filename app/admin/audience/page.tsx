import { getAdminSession } from '@/lib/admin-auth'
import { redirect } from 'next/navigation'
import { AudiencePage } from '@/components/admin/audience-page'

export default async function AdminAudiencePage() {
  const session = await getAdminSession()
  if (!session) {
    redirect('/admin/login')
  }
  return <AudiencePage />
}
