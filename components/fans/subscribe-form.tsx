'use client'

import { useMemo, useState } from 'react'
import { ArrowRight, Check, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { MARKETING_CONSENT_TEXT } from '@/lib/email-marketing'
import { cn } from '@/lib/utils'

type SubscribeFormProps = {
  source: string
  tags?: string[]
  placeholder?: string
  buttonLabel?: string
  compact?: boolean
  collectName?: boolean
  collectPhone?: boolean
  className?: string
}

type SubmitState = 'idle' | 'loading' | 'success' | 'error'

export function SubscribeForm({
  source,
  tags = [],
  placeholder = 'your@email.com',
  buttonLabel = 'Subscribe',
  compact = false,
  collectName = false,
  collectPhone = false,
  className,
}: SubscribeFormProps) {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [consent, setConsent] = useState(false)
  const [resubscribe, setResubscribe] = useState(false)
  const [website, setWebsite] = useState('')
  const [status, setStatus] = useState<SubmitState>('idle')
  const [message, setMessage] = useState<string | null>(null)

  const buttonText = useMemo(() => {
    if (status === 'success') return 'Subscribed'
    if (resubscribe) return 'Confirm Opt-In'
    return buttonLabel
  }, [buttonLabel, resubscribe, status])

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()

    if (!consent || !email) {
      setStatus('error')
      setMessage('Please enter your email and confirm consent.')
      return
    }

    setStatus('loading')
    setMessage(null)

    try {
      const response = await fetch('/api/fans/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          name: name || undefined,
          phone: phone || undefined,
          source: source || 'website',
          tags,
          marketingConsent: true,
          consentTimestamp: new Date().toISOString(),
          consentText: MARKETING_CONSENT_TEXT,
          resubscribe,
          website,
        }),
      })

      const payload = await response.json()

      if (!response.ok) {
        if (payload.code === 'requires_resubscribe_confirmation') {
          setStatus('idle')
          setResubscribe(true)
          setMessage(payload.message)
          return
        }

        throw new Error(payload.message || 'Unable to save your signup.')
      }

      setStatus('success')
      setMessage(payload.message || 'You are subscribed.')
      setEmail('')
      setName('')
      setPhone('')
      setConsent(false)
      setResubscribe(false)
      setTimeout(() => {
        setStatus('idle')
        setMessage(null)
      }, 4500)
    } catch (error) {
      setStatus('error')
      setMessage(error instanceof Error ? error.message : 'Unable to save your signup.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className={cn('space-y-4', className)}>
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={website}
        onChange={(event) => setWebsite(event.target.value)}
        className="hidden"
        aria-hidden="true"
      />

      {/* Optional Name and Phone Fields (shown when collectName/Phone is true) */}
      {(collectName || collectPhone) && !compact && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {collectName && (
            <Input
              type="text"
              placeholder="Your name (optional)"
              value={name}
              onChange={(event) => setName(event.target.value)}
              disabled={status === 'loading' || status === 'success'}
              className="h-12 rounded-lg border border-border/30 bg-background/70 px-4 text-sm"
            />
          )}
          {collectPhone && (
            <Input
              type="tel"
              placeholder="Phone number (optional)"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              disabled={status === 'loading' || status === 'success'}
              className="h-12 rounded-lg border border-border/30 bg-background/70 px-4 text-sm"
            />
          )}
        </div>
      )}

      <div className={cn('flex flex-col gap-3', compact ? 'sm:flex-row sm:gap-2' : 'sm:flex-row')}>
        <Input
          type="email"
          placeholder={placeholder}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          disabled={status === 'loading' || status === 'success'}
          className={cn(
            compact
              ? 'h-12 rounded-full border-border/50 bg-secondary pl-5'
              : 'h-14 rounded-full border border-border/30 bg-background/70 pl-6 pr-6 text-base',
          )}
          required
        />
        <Button
          type="submit"
          disabled={status === 'loading' || status === 'success'}
          className={cn(
            compact
              ? 'h-12 rounded-full bg-foreground px-8 text-background hover:bg-foreground/90'
              : 'group h-14 min-w-[160px] rounded-full bg-foreground px-8 text-base font-semibold text-background hover:shadow-lg-dark',
          )}
        >
          {status === 'loading' ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : status === 'success' ? (
            <>
              <Check className="mr-2 h-5 w-5" />
              {buttonText}
            </>
          ) : (
            <>
              {buttonText}
              <ArrowRight className="ml-2 h-5 w-5" />
            </>
          )}
        </Button>
      </div>

      <label className="flex items-start gap-3 text-left">
        <Checkbox checked={consent} onCheckedChange={(checked) => setConsent(checked === true)} />
        <span className="text-xs leading-5 text-muted-foreground">
          {MARKETING_CONSENT_TEXT}
        </span>
      </label>

      {message ? (
        <p
          className={cn(
            'text-sm',
            status === 'error' ? 'text-destructive' : status === 'success' ? 'text-emerald-500' : 'text-muted-foreground',
          )}
        >
          {message}
        </p>
      ) : null}
    </form>
  )
}
