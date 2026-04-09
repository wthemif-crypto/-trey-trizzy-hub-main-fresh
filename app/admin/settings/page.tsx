import { createClient } from '@/lib/supabase/server'
import { SettingsForm } from '@/components/admin/settings-form'

export default async function SettingsPage() {
  const supabase = await createClient()
  
  // Fetch all settings from the database
  const { data: settingsData } = await supabase
    .from('site_settings')
    .select('key, value')
  
  // Convert array to object for easier access
  const settings: Record<string, string> = {}
  settingsData?.forEach(({ key, value }) => {
    settings[key] = value
  })

  return (
    <div className="space-y-6 pb-20 md:pb-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Settings</h2>
        <p className="text-muted-foreground">Manage your site settings and preferences</p>
      </div>

      <SettingsForm initialSettings={settings} />
    </div>
  )
}
