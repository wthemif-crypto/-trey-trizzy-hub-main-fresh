import { redirect } from 'next/navigation'
import { ShieldCheck } from 'lucide-react'
import { DataTable } from '@/components/admin/data-table'
import { SectionCard } from '@/components/admin/section-card'
import { StatusBadge } from '@/components/admin/status-badge'
import { getAdminSession } from '@/lib/admin-auth'
import { mockAdminUsers } from '@/lib/admin-mock-data'

export default async function AdminUsersPage() {
  const session = await getAdminSession()

  if (!session) {
    redirect('/admin/login')
  }

  return (
    <div className="space-y-8 pb-8">
      <div className="space-y-3">
        <StatusBadge label="Admin Users" tone="accent" />
        <div className="space-y-2">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground">Private admin access and control summary</h2>
          <p className="max-w-3xl text-sm leading-7 text-muted-foreground">
            This route adds a premium permissions view without touching the current authentication or protected route system.
          </p>
        </div>
      </div>

      <SectionCard eyebrow="Roles" title="Admin roster" description="Owner, admin, editor, email manager, analyst, and moderator roles can be surfaced here." tone="accent" icon={ShieldCheck}>
        <DataTable
          columns={[
            { key: 'name', header: 'User', cell: (row) => <span className="font-medium text-foreground">{row.name}</span> },
            { key: 'role', header: 'Role', cell: (row) => row.role },
            { key: 'access', header: 'Access summary', cell: (row) => row.access },
            { key: 'status', header: 'Status', cell: (row) => <StatusBadge label={row.status} tone={row.status === 'Active' ? 'emerald' : 'amber'} /> },
          ]}
          rows={mockAdminUsers}
        />
      </SectionCard>
    </div>
  )
}
