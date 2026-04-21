"use client"

import { useState, useEffect } from "react"
import { Heart, Trash2, Clock, Loader2, RefreshCw, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { createClient, hasPublicSupabaseEnv } from "@/lib/supabase/client"
import { formatDistanceToNow } from "date-fns"

interface FanMail {
  id: string
  user_id: string
  subject: string
  message: string
  is_read: boolean
  created_at: string
}

function hasUsableSupabaseError(
  error: { message?: string; details?: string; hint?: string; code?: string } | null,
) {
  if (!error) return false

  return Boolean(error.message || error.details || error.hint || error.code)
}

export function FanMailPanel() {
  const [fanMail, setFanMail] = useState<FanMail[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedMail, setSelectedMail] = useState<FanMail | null>(null)

  const fetchFanMail = async () => {
    setIsLoading(true)

    if (!hasPublicSupabaseEnv()) {
      setFanMail([])
      setIsLoading(false)
      return
    }

    const supabase = createClient()
    
    const { data, error } = await supabase
      .from("fan_mail")
      .select("*")
      .order("created_at", { ascending: false })

    if (hasUsableSupabaseError(error)) {
      console.error("Error fetching fan mail:", error)
    } else {
      setFanMail(data || [])
    }
    setIsLoading(false)
  }

  useEffect(() => {
    if (!hasPublicSupabaseEnv()) {
      setFanMail([])
      setIsLoading(false)
      return
    }

    fetchFanMail()

    // Set up real-time subscription
    const supabase = createClient()
    const subscription = supabase
      .channel("admin_fan_mail_panel_changes")
      .on("postgres_changes", { event: "*", schema: "public", table: "fan_mail" }, () => {
        fetchFanMail()
      })
      .subscribe()

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  const markAsRead = async (id: string) => {
    if (!hasPublicSupabaseEnv()) {
      return
    }

    const supabase = createClient()
    await supabase
      .from("fan_mail")
      .update({ is_read: true })
      .eq("id", id)
    
    setFanMail(fanMail.map(m => m.id === id ? { ...m, is_read: true } : m))
  }

  const deleteMail = async (id: string) => {
    if (!hasPublicSupabaseEnv()) {
      return
    }

    const supabase = createClient()
    await supabase
      .from("fan_mail")
      .delete()
      .eq("id", id)
    
    setFanMail(fanMail.filter(m => m.id !== id))
    if (selectedMail?.id === id) setSelectedMail(null)
  }

  const unreadCount = fanMail.filter(m => !m.is_read).length

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden">
      <div className="p-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Heart className="w-5 h-5 text-pink-500" />
          <h3 className="font-semibold">Fan Mail</h3>
          {unreadCount > 0 && (
            <span className="px-2 py-0.5 bg-pink-500 text-white text-xs rounded-full">
              {unreadCount} new
            </span>
          )}
        </div>
        <Button variant="ghost" size="sm" onClick={fetchFanMail}>
          <RefreshCw className="w-4 h-4" />
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border">
        {/* Fan Mail List */}
        <div className="max-h-96 overflow-y-auto">
          {fanMail.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">
              <Heart className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No fan mail yet</p>
            </div>
          ) : (
            fanMail.map((mail) => (
              <button
                key={mail.id}
                onClick={() => {
                  setSelectedMail(mail)
                  if (!mail.is_read) markAsRead(mail.id)
                }}
                className={`w-full p-4 text-left hover:bg-muted/50 transition-colors border-b border-border last:border-b-0 ${
                  selectedMail?.id === mail.id ? "bg-muted/50" : ""
                } ${!mail.is_read ? "bg-pink-500/5" : ""}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      {!mail.is_read && (
                        <div className="w-2 h-2 rounded-full bg-pink-500 flex-shrink-0" />
                      )}
                      <Star className="w-4 h-4 text-pink-500" />
                      <p className="font-medium truncate">{mail.subject}</p>
                    </div>
                    <p className="text-sm text-muted-foreground truncate mt-1">{mail.message.slice(0, 50)}...</p>
                  </div>
                  <span className="text-xs text-muted-foreground flex-shrink-0">
                    {formatDistanceToNow(new Date(mail.created_at), { addSuffix: true })}
                  </span>
                </div>
              </button>
            ))
          )}
        </div>

        {/* Mail Detail */}
        <div className="p-4 min-h-[200px]">
          {selectedMail ? (
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-semibold flex items-center gap-2">
                    <Heart className="w-4 h-4 text-pink-500" />
                    {selectedMail.subject}
                  </h4>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                    <Clock className="w-3 h-3" />
                    {new Date(selectedMail.created_at).toLocaleString()}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => deleteMail(selectedMail.id)}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              <div className="bg-gradient-to-br from-pink-500/10 to-purple-500/10 rounded-lg p-4 border border-pink-500/20">
                <p className="whitespace-pre-wrap text-sm">{selectedMail.message}</p>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground">
              <p>Select a fan mail to view</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
