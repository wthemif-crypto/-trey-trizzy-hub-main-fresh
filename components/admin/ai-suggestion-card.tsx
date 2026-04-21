import { Sparkles } from 'lucide-react'

export function AiSuggestionCard({
  title,
  prompt,
}: {
  title: string
  prompt: string
}) {
  return (
    <div className="rounded-3xl border border-accent/15 bg-[linear-gradient(180deg,rgba(132,92,255,0.12),rgba(12,13,20,0.96))] p-5">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-accent/20 bg-accent/10 text-accent">
          <Sparkles className="h-4 w-4" />
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">{title}</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{prompt}</p>
        </div>
      </div>
    </div>
  )
}
