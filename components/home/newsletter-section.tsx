import { Mail } from 'lucide-react'
import { SubscribeForm } from '@/components/fans/subscribe-form'

interface NewsletterSectionProps {
  headline: string
  description: string
}

export function NewsletterSection({ headline, description }: NewsletterSectionProps) {
  return (
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-secondary/70 to-secondary/30 px-8 py-20 shadow-xl-dark ring-1 ring-border/20 md:px-20 md:py-28">
          <div
            className="absolute -right-32 -top-32 h-80 w-80 animate-pulse-glow rounded-full bg-accent/8 blur-3xl"
            style={{ animationDelay: '1s' }}
          />
          <div className="absolute -bottom-32 -left-32 h-64 w-64 animate-pulse-glow rounded-full bg-accent/6 blur-3xl" />

          <div className="relative mx-auto max-w-2xl text-center">
            <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-accent/25 to-accent/10 ring-1 ring-accent/30">
              <Mail className="glow-text h-7 w-7 text-accent/90" />
            </div>

            <h2 className="font-serif text-4xl font-bold italic leading-tight text-balance sm:text-5xl md:text-6xl">
              {headline}
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground/80">
              {description}
            </p>

            <SubscribeForm
              source="homepage"
              tags={['release_updates']}
              buttonLabel="Subscribe"
              className="mt-10"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
