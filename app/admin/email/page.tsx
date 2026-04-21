import { getAdminSession } from '@/lib/admin-auth'
import { redirect } from 'next/navigation'
import { EmailStudioPage } from '@/components/admin/email-studio-page'

export default async function AdminEmailPage() {
  const session = await getAdminSession()
  if (!session) {
    redirect('/admin/login')
  }
  return <EmailStudioPage />
}
