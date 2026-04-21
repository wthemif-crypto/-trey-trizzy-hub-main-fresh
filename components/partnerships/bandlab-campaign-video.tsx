import { cn } from '@/lib/utils'

interface BandlabCampaignVideoProps {
  className?: string
  label?: string
}

const VIDEO_SRC = '/media/partnerships/bandlab-paid-partnership.mp4'
const POSTER_SRC = '/media/partnerships/bandlab-paid-partnership-poster.jpg'

export function BandlabCampaignVideo({
  className,
  label = 'Completed brand campaign',
}: BandlabCampaignVideoProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-[32px] border border-white/10 bg-[linear-gradient(145deg,rgba(12,12,12,0.98),rgba(24,24,24,0.92))] p-3 shadow-[0_30px_90px_rgba(0,0,0,0.45)] sm:p-4',
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.18),transparent_42%),linear-gradient(180deg,rgba(255,255,255,0.04),transparent_28%)]" />

      <div className="relative z-10 mb-3 flex items-center justify-between gap-3 px-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-white/55 sm:mb-4">
        <span className="rounded-full border border-accent/30 bg-accent/15 px-3 py-1 text-accent/90">
          {label}
        </span>
        <span>BandLab x Trey Trizzy</span>
      </div>

      <div className="relative z-10 overflow-hidden rounded-[28px] border border-white/10 bg-black shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-black/30 via-black/10 to-transparent" />
        <div className="relative aspect-[512/638] w-full">
          <video
            controls
            playsInline
            preload="metadata"
            poster={POSTER_SRC}
            className="absolute inset-0 h-full w-full bg-black object-cover"
          >
            <source src={VIDEO_SRC} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </div>
  )
}
