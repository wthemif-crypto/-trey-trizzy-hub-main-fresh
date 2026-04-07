import Link from 'next/link'
import { Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface MembersOnlyLockProps {
  title?: string
  description?: string
  className?: string
}

export function MembersOnlyLock({
  title = 'Members Only',
  description = 'This content is exclusive to members.',
  className,
}: MembersOnlyLockProps) {
  return (
    <div className={cn(
      'flex flex-col items-center justify-center rounded-2xl border border-dashed border-accent/30 bg-accent/5 px-6 py-12 text-center',
      className
    )}>
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/20">
        <Lock className="h-6 w-6 text-accent" />
      </div>
      <h3 className="mt-4 font-serif text-xl font-bold italic">{title}</h3>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">
        {description}
      </p>
      <Button asChild className="mt-6 rounded-full">
        <Link href="/fan-access">
          Get Access
        </Link>
      </Button>
    </div>
  )
}
