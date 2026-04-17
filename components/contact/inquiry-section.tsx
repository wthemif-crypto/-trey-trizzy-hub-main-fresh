'use client'

import { useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

const inquiryModes = {
  booking: {
    title: 'Booking Inquiry',
    subtitle: 'Book Trey for a show, appearance, or exclusive performance.',
    buttonLabel: 'Book Trey',
    prompt: 'Share the event details, preferred dates, and what you need from Trey.',
  },
  feature: {
    title: 'Feature Inquiry',
    subtitle: 'Invite Trey to collaborate on your track or project.',
    buttonLabel: 'Feature With Trey',
    prompt: 'Tell us about your project, sound, and how you want Trey to contribute.',
  },
} as const

type InquiryMode = keyof typeof inquiryModes

const initialFormState = {
  name: '',
  email: '',
  phone: '',
  projectName: '',
  timeline: '',
  eventDate: '',
  budget: '',
  links: '',
  message: '',
}

type InquiryForm = typeof initialFormState

export function InquirySection() {
  const [mode, setMode] = useState<InquiryMode | null>(null)
  const [formData, setFormData] = useState<InquiryForm>(initialFormState)
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState<string>('')

  const selectedMode = mode ? inquiryModes[mode] : null

  const isValid = useMemo(() => {
    if (!selectedMode) return false
    const isEmailValid = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i.test(formData.email)
    const bookingDateValid = mode !== 'booking' || formData.eventDate.trim().length > 0

    return (
      formData.name.trim().length >= 2 &&
      isEmailValid &&
      formData.projectName.trim().length >= 2 &&
      formData.message.trim().length >= 10 &&
      bookingDateValid
    )
  }, [formData, selectedMode, mode])

  const handleChange = (field: keyof InquiryForm, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }))
  }

  const resetForm = () => {
    setFormData(initialFormState)
    setStatus('idle')
    setErrorMessage('')
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!mode || !isValid) return

    setStatus('sending')
    setErrorMessage('')

    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: mode, ...formData }),
      })

      if (!response.ok) {
        const result = await response.json().catch(() => null)
        setErrorMessage(
          result?.error || 'Unable to submit your request right now. Please try again later.',
        )
        setStatus('error')
        return
      }

      setStatus('success')
      setFormData(initialFormState)
    } catch (error) {
      console.error(error)
      setErrorMessage('Unable to submit your request right now. Please try again later.')
      setStatus('error')
    }
  }

  return (
    <section className="px-6 py-20 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-[2rem] border border-white/10 bg-background/80 p-8 shadow-2xl shadow-black/20 backdrop-blur-xl md:p-12">
          <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-start">
            <div className="space-y-6">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.34em] text-accent/90">
                  Collaborate with Trey
                </p>
                <h2 className="mt-4 font-serif text-4xl font-bold italic leading-tight text-balance sm:text-5xl">
                  Ready to book or collaborate?
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground/90">
                  Choose the path that matches your inquiry and share the details so Trey can respond with availability, pricing, and next steps.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => {
                    setMode('booking')
                    resetForm()
                  }}
                  className={cn(
                    'group rounded-full border px-5 py-4 text-left transition-all duration-300 sm:px-6 sm:py-5',
                    mode === 'booking'
                      ? 'border-accent bg-accent/10 shadow-xl shadow-accent/10'
                      : 'border-white/10 bg-white/5 hover:border-accent/40 hover:bg-accent/5',
                  )}
                >
                  <span className="block text-sm font-semibold uppercase tracking-[0.18em] text-accent">
                    Book Trey
                  </span>
                  <span className="mt-3 block text-sm font-medium leading-snug text-foreground break-words">
                    Perfect for events, appearances, and live performances.
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMode('feature')
                    resetForm()
                  }}
                  className={cn(
                    'group rounded-full border px-5 py-4 text-left transition-all duration-300 sm:px-6 sm:py-5',
                    mode === 'feature'
                      ? 'border-accent bg-accent/10 shadow-xl shadow-accent/10'
                      : 'border-white/10 bg-white/5 hover:border-accent/40 hover:bg-accent/5',
                  )}
                >
                  <span className="block text-sm font-semibold uppercase tracking-[0.18em] text-accent">
                    Feature With Trey
                  </span>
                  <span className="mt-3 block text-sm font-medium leading-snug text-foreground break-words">
                    Share your track idea and invite Trey to join the session.
                  </span>
                </button>
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-white/10 bg-secondary/70 p-6 shadow-lg shadow-black/10 sm:p-8">
              {mode ? (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.26em] text-accent/90">
                      {selectedMode?.buttonLabel}
                    </p>
                    <h3 className="text-3xl font-semibold text-foreground/95">
                      {selectedMode?.title}
                    </h3>
                    <p className="text-sm text-muted-foreground/80">
                      {selectedMode?.prompt}
                    </p>
                  </div>

                  {status === 'success' ? (
                    <div className="rounded-3xl border border-emerald-500/20 bg-emerald-500/10 p-5 text-sm text-emerald-900">
                      Thanks for submitting your request. Trey&apos;s team will review it and reach out shortly.
                    </div>
                  ) : null}

                  {status === 'error' ? (
                    <div className="rounded-3xl border border-destructive/20 bg-destructive/10 p-5 text-sm text-destructive-900">
                      {errorMessage || 'There was a problem sending your inquiry. Please try again.'}
                    </div>
                  ) : null}

                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="space-y-2 text-sm text-foreground/80">
                        Name
                        <Input
                          value={formData.name}
                          onChange={(event) => handleChange('name', event.target.value)}
                          placeholder="Your name"
                          required
                        />
                      </label>
                      <label className="space-y-2 text-sm text-foreground/80">
                        Email
                        <Input
                          type="email"
                          value={formData.email}
                          onChange={(event) => handleChange('email', event.target.value)}
                          placeholder="you@example.com"
                          required
                        />
                      </label>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="space-y-2 text-sm text-foreground/80">
                        Phone
                        <Input
                          value={formData.phone}
                          onChange={(event) => handleChange('phone', event.target.value)}
                          placeholder="Preferred contact number"
                        />
                      </label>
                      {mode === 'booking' ? (
                        <label className="space-y-2 text-sm text-foreground/80">
                          Event Date
                          <Input
                            type="date"
                            value={formData.eventDate}
                            onChange={(event) => handleChange('eventDate', event.target.value)}
                            required
                          />
                        </label>
                      ) : (
                        <label className="space-y-2 text-sm text-foreground/80">
                          Desired Timeline
                          <Input
                            value={formData.timeline}
                            onChange={(event) => handleChange('timeline', event.target.value)}
                            placeholder="Example: next 4-6 weeks"
                          />
                        </label>
                      )}
                    </div>

                    <label className="space-y-2 text-sm text-foreground/80">
                      {mode === 'booking' ? 'Event or Booking Name' : 'Project / Track Name'}
                      <Input
                        value={formData.projectName}
                        onChange={(event) => handleChange('projectName', event.target.value)}
                        placeholder={
                          mode === 'booking'
                            ? 'Private showcase, festival set, headline performance'
                            : 'Single, EP, mixtape, or feature concept'
                        }
                        required
                      />
                    </label>

                    <label className="space-y-2 text-sm text-foreground/80">
                      Budget / Offer
                      <Input
                        value={formData.budget}
                        onChange={(event) => handleChange('budget', event.target.value)}
                        placeholder="Budget, fee range, or compensation"
                      />
                    </label>

                    <label className="space-y-2 text-sm text-foreground/80">
                      Links / References
                      <Input
                        value={formData.links}
                        onChange={(event) => handleChange('links', event.target.value)}
                        placeholder="Spotify, SoundCloud, demo links, references"
                      />
                    </label>

                    <label className="space-y-2 text-sm text-foreground/80">
                      Message
                      <Textarea
                        value={formData.message}
                        onChange={(event) => handleChange('message', event.target.value)}
                        placeholder={
                          mode === 'booking'
                            ? 'Tell us about the event, audience, and your ideal Trey performance.'
                            : 'Describe your idea, artist chemistry, sound, and why you want Trey on the track.'
                        }
                        required
                        rows={6}
                      />
                    </label>

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="submit"
                        onClick={handleSubmit}
                        disabled={!isValid || status === 'sending'}
                        className="inline-flex h-14 w-full items-center justify-center rounded-full bg-foreground px-6 text-base font-semibold text-background transition-all duration-300 hover:bg-foreground/90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                      >
                        {status === 'sending' ? 'Sending...' : 'Send Request'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setMode(null)
                          resetForm()
                        }}
                        className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
                      >
                        Back to inquiry options
                      </button>
                    </div>
                  </form>
                </div>
              ) : (
                <div className="space-y-4 rounded-[1.5rem] border border-dashed border-white/10 bg-background/70 p-8 text-center">
                  <p className="text-sm uppercase tracking-[0.24em] text-accent/90">
                    Start your inquiry
                  </p>
                  <h3 className="text-2xl font-semibold text-foreground/95">
                    Select the right path and tell us what you need.
                  </h3>
                  <p className="max-w-md mx-auto text-sm leading-relaxed text-muted-foreground/80">
                    Booking and feature requests are handled by Trey&apos;s team. Select an option to open the right form.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
