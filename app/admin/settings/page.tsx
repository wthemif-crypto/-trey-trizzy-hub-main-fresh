import { getAdminSession } from '@/lib/admin-auth'
import { redirect } from 'next/navigation'
import { SettingsPageModule } from '@/components/admin/settings-page'

export default async function SettingsPage() {
  const session = await getAdminSession()
  if (!session) {
    redirect('/admin/login')
  }
  return <SettingsPageModule />
}
