"use client"

import { useState, useEffect } from "react"
import { Mail, Trash2, Check, Clock, Loader2, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { createClient, hasPublicSupabaseEnv } from "@/lib/supabase/client"
import { formatDistanceToNow } from "date-fns"

interface Message {
  id: string
  name: string
  email: string
  message: string
  is_read: boolean
  created_at: string
  user_id: string | null
}

function hasUsableSupabaseError(
  error: { message?: string; details?: string; hint?: string; code?: string } | null,
) {
  if (!error) return false

  return Boolean(error.message || error.details || error.hint || error.code)
}

export function MessagesPanel() {
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)

  const fetchMessages = async () => {
    setIsLoading(true)

    if (!hasPublicSupabaseEnv()) {
      setMessages([])
      setIsLoading(false)
      return
    }

    const supabase = createClient()
    
    const { data, error } = await supabase
      .from("fan_mail")
      .select("*")
      .order("created_at", { ascending: false })

    if (hasUsableSupabaseError(error)) {
      console.error("Error fetching messages:", error)
    } else {
      setMessages(data || [])
    }
    setIsLoading(false)
  }

  useEffect(() => {
    if (!hasPublicSupabaseEnv()) {
      setMessages([])
      setIsLoading(false)
      return
    }

    fetchMessages()

    // Set up real-time subscription
    const supabase = createClient()
    const subscription = supabase
      .channel("admin_messages_panel_fan_mail_changes")
      .on("postgres_changes", { event: "*", schema: "public", table: "fan_mail" }, () => {
        fetchMessages()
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
    
    setMessages(messages.map(m => m.id === id ? { ...m, is_read: true } : m))
  }

  const deleteMessage = async (id: string) => {
    if (!hasPublicSupabaseEnv()) {
      return
    }

    const supabase = createClient()
    await supabase
      .from("fan_mail")
      .delete()
      .eq("id", id)
    
    setMessages(messages.filter(m => m.id !== id))
    if (selectedMessage?.id === id) setSelectedMessage(null)
  }

  const unreadCount = messages.filter(m => !m.is_read).length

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
          <Mail className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">Fan Mail</h3>
          {unreadCount > 0 && (
            <span className="px-2 py-0.5 bg-primary text-primary-foreground text-xs rounded-full">
              {unreadCount} new
            </span>
          )}
        </div>
        <Button variant="ghost" size="sm" onClick={fetchMessages}>
          <RefreshCw className="w-4 h-4" />
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border">
        {/* Message List */}
        <div className="max-h-96 overflow-y-auto">
          {messages.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">
              <Mail className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No messages yet</p>
            </div>
          ) : (
            messages.map((msg) => (
              <button
                key={msg.id}
                onClick={() => {
                  setSelectedMessage(msg)
                  if (!msg.is_read) markAsRead(msg.id)
                }}
                className={`w-full p-4 text-left hover:bg-muted/50 transition-colors border-b border-border last:border-b-0 ${
                  selectedMessage?.id === msg.id ? "bg-muted/50" : ""
                } ${!msg.is_read ? "bg-primary/5" : ""}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      {!msg.is_read && (
                        <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                      )}
                      <p className="font-medium truncate">{msg.name}</p>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{msg.message.substring(0, 50)}...</p>
                  </div>
                  <span className="text-xs text-muted-foreground flex-shrink-0">
                    {formatDistanceToNow(new Date(msg.created_at), { addSuffix: true })}
                  </span>
                </div>
              </button>
            ))
          )}
        </div>

        {/* Message Detail */}
        <div className="p-4 min-h-[200px]">
          {selectedMessage ? (
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-semibold">Fan Mail from {selectedMessage.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {selectedMessage.email}
                  </p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                    <Clock className="w-3 h-3" />
                    {new Date(selectedMessage.created_at).toLocaleString()}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => deleteMessage(selectedMessage.id)}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              <div className="bg-muted/30 rounded-lg p-4">
                <p className="whitespace-pre-wrap text-sm">{selectedMessage.message}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open(`mailto:${selectedMessage.email}?subject=Re: Your message to Trey Trizzy`)}
              >
                Reply via Email
              </Button>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground">
              <p>Select a message to view</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
