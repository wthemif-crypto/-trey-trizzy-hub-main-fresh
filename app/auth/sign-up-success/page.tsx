import Link from 'next/link'
import { ArrowRight, Download, Mail, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { FAN_ACCESS_COPY } from '@/lib/fan-access'

const signUpSuccessCopy = FAN_ACCESS_COPY.signUpSuccess

export default function SignUpSuccessPage() {
  return (
    <div className="px-6 pt-20">
      <div className="mx-auto flex min-h-[70vh] max-w-3xl items-center justify-center py-12">
        <div className="w-full rounded-[2rem] border border-white/10 bg-gradient-to-br from-secondary/65 to-secondary/30 p-8 text-center shadow-xl-dark md:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/20">
            <Mail className="h-8 w-8 text-accent" />
          </div>
          <div className="mt-6 inline-flex rounded-full border border-accent/25 bg-accent/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-accent/90">
            Fan Access unlocked
          </div>
          <h1 className="mt-6 text-center font-serif text-3xl font-bold italic sm:text-4xl">
            {signUpSuccessCopy.headline}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-center leading-7 text-muted-foreground">
            {signUpSuccessCopy.body}
          </p>

          <div className="mx-auto mt-8 grid max-w-2xl gap-4 md:grid-cols-2">
            <div className="rounded-[1.5rem] border border-accent/15 bg-accent/8 p-5 text-left">
              <div className="flex items-start gap-3">
                <Download className="mt-0.5 h-5 w-5 text-accent" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent/90">
                    First reward
                  </p>
                  <p className="mt-2 text-sm leading-6 text-foreground/90">
                    Confirm your email to unlock &quot;Leave Me Be&quot; and be ready for the next private drop.
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5 text-left">
              <div className="flex items-start gap-3">
                <Sparkles className="mt-0.5 h-5 w-5 text-accent" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent/90">
                    What happens next
                  </p>
                  <p className="mt-2 text-sm leading-6 text-foreground/90">
                    Once confirmed, you are on the inside for early music, exclusive drops, and direct Trey updates before the public sees them.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <Button asChild className="h-12 rounded-full bg-foreground px-8 text-background hover:bg-foreground/90">
              <Link href="/fan-access">
                {signUpSuccessCopy.button}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
