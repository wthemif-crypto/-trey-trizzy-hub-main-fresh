import { redirect } from 'next/navigation'
import { KeyRound, ShieldCheck, UserCog, Users } from 'lucide-react'
import { AdminModuleCard, AdminPageIntro, AdminStatusPill } from '@/components/admin/admin-primitives'
import { getAdminSession } from '@/lib/admin-auth'
import { createAdminClient } from '@/lib/supabase/admin'

type AdminUserRecord = {
  username: string
  role: string | null
  user_id: string | null
  created_at?: string
}

export default async function AdminUsersPage() {
  const session = await getAdminSession()

  if (!session) {
    redirect('/admin/login')
  }

  let adminUsers: AdminUserRecord[] = []

  try {
    const admin = createAdminClient()
    const result = await admin.from('admin_users').select('username, role, user_id, created_at').order('created_at', { ascending: true })
    adminUsers = (result.data as AdminUserRecord[] | null) ?? []
  } catch {
    adminUsers = []
  }

  return (
    <div className="space-y-8">
      <AdminPageIntro
        eyebrow="Admin Users"
        title="Role-Based Access & Security"
        description="Control who can manage publishing, site state, email campaigns, and high-impact platform settings. Built for a trusted inner circle, not generic back-office software."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <AdminModuleCard eyebrow="Access" title="Admin seats" description="Current provisioned admin identities." icon={Users} tone="accent">
          <p className="text-3xl font-semibold tracking-[-0.04em] text-foreground">{adminUsers.length}</p>
        </AdminModuleCard>
        <AdminModuleCard eyebrow="Security" title="Privilege model" description="Separate broad admin access from high-impact control authority." icon={ShieldCheck} tone="emerald">
          <div className="flex flex-wrap gap-2">
            <AdminStatusPill label="Role-aware" tone="emerald" />
            <AdminStatusPill label="Protected routes" tone="accent" />
          </div>
        </AdminModuleCard>
        <AdminModuleCard eyebrow="Policy" title="Publishing control" description="Restrict high-impact changes to trusted operators." icon={UserCog} tone="amber">
          <div className="rounded-2xl border border-white/8 bg-background/55 px-4 py-3 text-sm text-muted-foreground">
            Email, site controls, settings, and admin management should remain review-sensitive.
          </div>
        </AdminModuleCard>
        <AdminModuleCard eyebrow="Hygiene" title="Security posture" description="Protect access with least-privilege thinking and clean handoffs." icon={KeyRound} tone="rose">
          <div className="rounded-2xl border border-white/8 bg-background/55 px-4 py-3 text-sm text-muted-foreground">
            Audit access regularly and reserve super-admin powers for a very small set of users.
          </div>
        </AdminModuleCard>
      </div>

      <AdminModuleCard
        eyebrow="Team Access"
        title="Current admin users"
        description="A clear view of who can operate the site and how much power they hold."
        icon={ShieldCheck}
        tone="accent"
      >
        <div className="space-y-3">
          {adminUsers.length > 0 ? (
            adminUsers.map((user) => (
              <div key={`${user.username}-${user.user_id ?? 'local'}`} className="flex flex-col gap-3 rounded-2xl border border-white/8 bg-background/55 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">{user.username}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    {user.user_id ? `Linked user: ${user.user_id}` : 'Credential-based admin account'}
                  </p>
                </div>
                <AdminStatusPill label={user.role || 'admin'} tone={user.role === 'super_admin' ? 'rose' : 'emerald'} />
              </div>
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-white/10 bg-background/45 px-4 py-8 text-sm text-muted-foreground">
              Admin users could not be loaded from the current environment.
            </div>
          )}
        </div>
      </AdminModuleCard>
    </div>
  )
}
