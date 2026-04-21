import Link from 'next/link'
import { MailCheck, MailX } from 'lucide-react'
import { unsubscribeFanByToken } from '@/lib/fan-mailing'

type UnsubscribePageProps = {
  searchParams: Promise<{
    token?: string
  }>
}

export default async function UnsubscribePage({ searchParams }: UnsubscribePageProps) {
  const { token } = await searchParams
  const result = token ? await unsubscribeFanByToken(token) : { ok: false, message: 'Missing unsubscribe token.' }

  return (
    <main className="min-h-screen bg-background px-6 py-24">
      <div className="mx-auto max-w-2xl">
        <div className="overflow-hidden rounded-[32px] border border-border/40 bg-card/80 shadow-xl-dark">
          <div className="border-b border-border/30 bg-gradient-to-br from-secondary/90 via-secondary/50 to-background px-8 py-10">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-accent/30 bg-accent/10">
              {result.ok ? (
                <MailCheck className="h-8 w-8 text-accent" />
              ) : (
                <MailX className="h-8 w-8 text-destructive" />
              )}
            </div>
            <h1 className="mt-6 font-serif text-4xl font-bold italic text-foreground">
              {result.ok ? 'You are unsubscribed.' : 'We could not process that link.'}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
              {result.ok
                ? result.alreadyUnsubscribed
                  ? `${result.email} was already removed from Trey Trizzy marketing emails.`
                  : `${result.email} has been removed from Trey Trizzy marketing emails.`
                : result.message}
            </p>
          </div>

          <div className="space-y-4 px-8 py-8 text-sm leading-7 text-muted-foreground">
            <p>
              You can still visit the site, listen to new releases, and sign up again later if you want updates
              back in your inbox.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background transition hover:bg-foreground/90"
              >
                Back to Site
              </Link>
              <Link
                href="/fan-access"
                className="inline-flex items-center justify-center rounded-full border border-border/50 px-5 py-3 text-sm font-semibold text-foreground transition hover:border-accent/40 hover:bg-accent/5"
              >
                Fan Access
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
