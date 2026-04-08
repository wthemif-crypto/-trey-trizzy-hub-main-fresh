import Link from 'next/link'
import { Mail, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function SignUpSuccessPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 pt-20">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/20">
        <Mail className="h-8 w-8 text-accent" />
      </div>
      <h1 className="mt-6 text-center font-serif text-3xl font-bold">
        Check Your Email
      </h1>
      <p className="mt-4 max-w-md text-center text-muted-foreground">
        We&apos;ve sent you a confirmation email. Click the link in the email to activate your Fan Access account and unlock exclusive content.
      </p>
      <div className="mt-8">
        <Button asChild className="rounded-full">
          <Link href="/fan-access">
            Back to Fan Access
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  )
}
