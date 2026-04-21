import type { ComponentType } from 'react'
import { ExternalLink } from 'lucide-react'
import { FaAmazon, FaXTwitter } from 'react-icons/fa6'
import {
  SiApplemusic,
  SiBandlab,
  SiFacebook,
  SiInstagram,
  SiSnapchat,
  SiSoundcloud,
  SiSpotify,
  SiTidal,
  SiTiktok,
  SiYoutube,
  SiYoutubemusic,
} from 'react-icons/si'
import { cn } from '@/lib/utils'

export type PlatformName =
  | 'spotify'
  | 'appleMusic'
  | 'amazonMusic'
  | 'youtube'
  | 'youtubeMusic'
  | 'bandlab'
  | 'soundcloud'
  | 'tidal'
  | 'instagram'
  | 'twitter'
  | 'tiktok'
  | 'facebook'
  | 'snapchat'
  | 'website'

type PlatformConfig = {
  label: string
  icon: ComponentType<{ className?: string }>
  brandClassName?: string
}

const platformConfig: Record<PlatformName, PlatformConfig> = {
  spotify: {
    label: 'Spotify',
    icon: SiSpotify,
    brandClassName: 'text-[#1ED760]',
  },
  appleMusic: {
    label: 'Apple Music',
    icon: SiApplemusic,
    brandClassName: 'text-[#FA233B]',
  },
  amazonMusic: {
    label: 'Amazon Music',
    icon: FaAmazon,
    brandClassName: 'text-[#24D1DE]',
  },
  youtube: {
    label: 'YouTube',
    icon: SiYoutube,
    brandClassName: 'text-[#FF0033]',
  },
  youtubeMusic: {
    label: 'YouTube Music',
    icon: SiYoutubemusic,
    brandClassName: 'text-[#FF0033]',
  },
  bandlab: {
    label: 'BandLab',
    icon: SiBandlab,
    brandClassName: 'text-foreground',
  },
  soundcloud: {
    label: 'SoundCloud',
    icon: SiSoundcloud,
    brandClassName: 'text-[#FF6A00]',
  },
  tidal: {
    label: 'TIDAL',
    icon: SiTidal,
    brandClassName: 'text-foreground',
  },
  instagram: {
    label: 'Instagram',
    icon: SiInstagram,
    brandClassName: 'text-[#E4405F]',
  },
  twitter: {
    label: 'X (Twitter)',
    icon: FaXTwitter,
    brandClassName: 'text-foreground',
  },
  tiktok: {
    label: 'TikTok',
    icon: SiTiktok,
    brandClassName: 'text-foreground',
  },
  facebook: {
    label: 'Facebook',
    icon: SiFacebook,
    brandClassName: 'text-[#1877F2]',
  },
  snapchat: {
    label: 'Snapchat',
    icon: SiSnapchat,
    brandClassName: 'text-[#FFFC00]',
  },
  website: {
    label: 'Website',
    icon: ExternalLink,
    brandClassName: 'text-foreground',
  },
}

function isPlatformName(value: string): value is PlatformName {
  return value in platformConfig
}

function formatPlatformName(value: string) {
  return value
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (letter) => letter.toUpperCase())
}

export function getPlatformLabel(platform: string) {
  if (isPlatformName(platform)) {
    return platformConfig[platform].label
  }

  return formatPlatformName(platform)
}

interface PlatformLogoProps {
  platform: string
  className?: string
  brand?: boolean
}

export function PlatformLogo({
  platform,
  className,
  brand = false,
}: PlatformLogoProps) {
  const config = isPlatformName(platform)
    ? platformConfig[platform]
    : platformConfig.website

  const Icon = config.icon

  return (
    <Icon
      aria-hidden="true"
      className={cn(className, brand && config.brandClassName)}
    />
  )
}
