"use client"

import { useEffect, useState } from "react"
import { Clock, Heart, Loader2, MailWarning, RefreshCw, Star, Trash2 } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { Button } from "@/components/ui/button"

interface FanMailMessage {
  id: string
  user_id: string | null
  subject: string
  message: string
  is_read: boolean
  created_at: string
}

interface FanMailResponse {
  messages?: FanMailMessage[]
  error?: string
  details?: string
}

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message
  }

  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof (error as { message?: unknown }).message === "string"
  ) {
    return (error as { message: string }).message
  }

  return "Unknown error"
}

async function parseResponse<T>(response: Response): Promise<T> {
  const payload = (await response.json().catch(() => null)) as T | null

  if (!response.ok) {
    const message =
      payload &&
      typeof payload === "object" &&
      "error" in payload &&
      typeof (payload as { error?: unknown }).error === "string"
        ? (payload as { error: string }).error
        : `Request failed with status ${response.status}`
    const details =
      payload &&
      typeof payload === "object" &&
      "details" in payload &&
      typeof (payload as { details?: unknown }).details === "string"
        ? (payload as { details: string }).details
        : ""

    throw new Error(details ? `${message} ${details}` : message)
  }

  if (!payload) {
    throw new Error("Empty response from fan mail API.")
  }

  return payload
}

export function FanMailPanel() {
  const [messages, setMessages] = useState<FanMailMessage[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeMessageId, setActiveMessageId] = useState<string | null>(null)

  const fetchMessages = async () => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/admin/fan-mail", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      })
      const payload = await parseResponse<FanMailResponse>(response)
      setMessages(Array.isArray(payload.messages) ? payload.messages : [])
    } catch (fetchError) {
      const message = getErrorMessage(fetchError)
      console.error("Error fetching fan mail:", fetchError)
      setMessages([])
      setError(message)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchMessages()
  }, [])

  const markAsRead = async (id: string) => {
    setActiveMessageId(id)
    setError(null)

    try {
      const response = await fetch("/api/admin/fan-mail", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ id }),
      })
      const payload = await parseResponse<{ success: boolean; message?: FanMailMessage }>(response)

      setMessages((current) =>
        current.map((message) =>
          message.id === id ? payload.message ?? { ...message, is_read: true } : message,
        ),
      )
    } catch (updateError) {
      const message = getErrorMessage(updateError)
      console.error(`Error marking fan mail ${id} as read:`, updateError)
      setError(message)
    } finally {
      setActiveMessageId(null)
    }
  }

  const deleteMessage = async (id: string) => {
    setActiveMessageId(id)
    setError(null)

    try {
      const response = await fetch("/api/admin/fan-mail", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ id }),
      })
      await parseResponse<{ success: boolean }>(response)
      setMessages((current) => current.filter((message) => message.id !== id))
    } catch (deleteError) {
      const message = getErrorMessage(deleteError)
      console.error(`Error deleting fan mail ${id}:`, deleteError)
      setError(message)
    } finally {
      setActiveMessageId(null)
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]">
      <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-rose-500/20 bg-rose-500/10">
            <Heart className="h-4 w-4 text-rose-300" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Fan Mail Inbox</h3>
            <p className="text-sm text-muted-foreground">Private admin access to messages sent by the audience.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-muted-foreground">
            {messages.length} message{messages.length === 1 ? "" : "s"}
          </span>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={fetchMessages}
            disabled={isLoading}
            className="rounded-full border border-white/10 bg-white/5 hover:bg-white/10"
            aria-label="Refresh fan mail"
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
          </Button>
        </div>
      </div>

      {error ? (
        <div className="border-b border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">
          <div className="flex items-start gap-2">
            <MailWarning className="mt-0.5 h-4 w-4 shrink-0" />
            <p>{error}</p>
          </div>
        </div>
      ) : null}

      <div className="max-h-[540px] overflow-y-auto">
        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-rose-300" />
          </div>
        ) : messages.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <Heart className="mx-auto h-12 w-12 text-rose-300/50" />
            <p className="mt-4 text-base font-medium text-foreground">No fan mail yet</p>
            <p className="mt-2 text-sm text-muted-foreground">New messages from fans will show up here as they come in.</p>
          </div>
        ) : (
          messages.map((message) => {
            const isBusy = activeMessageId === message.id

            return (
              <div
                key={message.id}
                className={`border-b border-white/10 px-4 py-4 last:border-b-0 ${
                  message.is_read ? "bg-transparent" : "bg-white/[0.04]"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1 space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground/95">
                        {message.subject || "Untitled message"}
                      </h4>
                      {!message.is_read ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/20 bg-amber-500/10 px-2 py-0.5 text-[11px] font-medium text-amber-200">
                          <Star className="h-3 w-3" />
                          New
                        </span>
                      ) : null}
                    </div>

                    <p className="whitespace-pre-wrap text-sm leading-6 text-muted-foreground">{message.message}</p>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />
                        {formatDistanceToNow(new Date(message.created_at), { addSuffix: true })}
                      </span>
                      {message.user_id ? <span className="font-mono text-[11px] text-foreground/60">{message.user_id}</span> : null}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {!message.is_read ? (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => markAsRead(message.id)}
                        disabled={isBusy}
                        className="rounded-full border-white/10 bg-white/5 hover:bg-white/10"
                      >
                        {isBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Mark Read"}
                      </Button>
                    ) : null}
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => deleteMessage(message.id)}
                      disabled={isBusy}
                      className="rounded-full text-destructive hover:bg-destructive/10 hover:text-destructive"
                      aria-label="Delete fan mail"
                    >
                      {isBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
