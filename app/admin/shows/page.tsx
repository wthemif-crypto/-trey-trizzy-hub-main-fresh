import { getAdminSession } from '@/lib/admin-auth'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'
import { Plus, Calendar, MapPin, MoreHorizontal, Pencil, Trash2, ExternalLink, Ticket } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { DeleteShowButton } from '@/components/admin/delete-show-button'

export default async function ShowsAdmin() {
  const session = await getAdminSession()
  if (!session) {
    redirect('/admin/login')
  }
  
  const supabase = await createClient()
  
  const { data: shows } = await supabase
    .from('shows')
    .select('*')
    .order('date', { ascending: true })

  const upcomingShows = shows?.filter(s => new Date(s.date) >= new Date()) || []
  const pastShows = shows?.filter(s => new Date(s.date) < new Date()) || []

  return (
    <div className="space-y-6 pb-20 md:pb-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Shows</h2>
          <p className="text-muted-foreground">Manage your tour dates and events</p>
        </div>
        <Link href="/admin/shows/new">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Show
          </Button>
        </Link>
      </div>

      {/* Upcoming Shows */}
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Shows</CardTitle>
          <CardDescription>
            {upcomingShows.length} upcoming show{upcomingShows.length !== 1 ? 's' : ''}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="divide-y divide-border">
            {upcomingShows.map((show) => (
              <div key={show.id} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                {/* Date */}
                <div className="flex h-14 w-14 flex-shrink-0 flex-col items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <span className="text-xs font-medium uppercase">
                    {new Date(show.date).toLocaleDateString('en-US', { month: 'short' })}
                  </span>
                  <span className="text-lg font-bold">
                    {new Date(show.date).getDate()}
                  </span>
                </div>
                
                {/* Info */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate font-medium">{show.venue}</h3>
                    {show.is_sold_out && (
                      <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive">
                        Sold Out
                      </span>
                    )}
                    {show.is_cancelled && (
                      <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground line-through">
                        Cancelled
                      </span>
                    )}
                  </div>
                  <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    {show.city}, {show.state}
                  </div>
                </div>

                {/* Actions */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-5 w-5" />
                      <span className="sr-only">Actions</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem asChild>
                      <Link href={`/admin/shows/${show.id}`}>
                        <Pencil className="mr-2 h-4 w-4" />
                        Edit
                      </Link>
                    </DropdownMenuItem>
                    {show.ticket_url && (
                      <DropdownMenuItem asChild>
                        <a href={show.ticket_url} target="_blank" rel="noopener noreferrer">
                          <Ticket className="mr-2 h-4 w-4" />
                          View Tickets
                        </a>
                      </DropdownMenuItem>
                    )}
                    <DeleteShowButton showId={show.id} showVenue={show.venue} />
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ))}
            
            {upcomingShows.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Calendar className="mb-4 h-12 w-12 text-muted-foreground/30" />
                <h3 className="font-medium">No upcoming shows</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Add your next show to get started
                </p>
                <Link href="/admin/shows/new">
                  <Button className="mt-4 gap-2">
                    <Plus className="h-4 w-4" />
                    Add Show
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Past Shows */}
      {pastShows.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Past Shows</CardTitle>
            <CardDescription>
              {pastShows.length} past show{pastShows.length !== 1 ? 's' : ''}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="divide-y divide-border">
              {pastShows.slice(0, 5).map((show) => (
                <div key={show.id} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0 opacity-60">
                  <div className="flex h-10 w-10 flex-shrink-0 flex-col items-center justify-center rounded-lg bg-secondary text-muted-foreground">
                    <span className="text-[10px] font-medium uppercase">
                      {new Date(show.date).toLocaleDateString('en-US', { month: 'short' })}
                    </span>
                    <span className="text-sm font-bold">
                      {new Date(show.date).getDate()}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{show.venue}</p>
                    <p className="text-xs text-muted-foreground">{show.city}, {show.state}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

