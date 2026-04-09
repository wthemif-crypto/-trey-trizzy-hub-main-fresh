import Link from 'next/link'
import { AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function AuthErrorPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 pt-20">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-destructive/20">
        <AlertCircle className="h-8 w-8 text-destructive" />
      </div>
      <h1 className="mt-6 text-center font-serif text-3xl font-bold">
        Authentication Error
      </h1>
      <p className="mt-4 max-w-md text-center text-muted-foreground">
        Something went wrong during authentication. Please try again or contact support if the problem persists.
      </p>
      <div className="mt-8 flex gap-4">
        <Button asChild variant="outline" className="rounded-full">
          <Link href="/">Go Home</Link>
        </Button>
        <Button asChild className="rounded-full">
          <Link href="/fan-access">Try Again</Link>
        </Button>
      </div>
    </div>
  )
}
