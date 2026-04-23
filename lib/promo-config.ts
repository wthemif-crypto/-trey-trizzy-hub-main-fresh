/**
 * Temporary Promotional Configuration
 * 
 * This file centralizes all promotional content for easy management.
 * To disable promotions, set PROMO_ENABLED to false.
 * 
 * Messaging automatically switches between pre-release (countdown) and post-release
 * (now available) messaging based on the current date. No manual updates needed.
 * 
 * After the campaign ends, this can be safely removed along with:
 * - components/promo/promo-banner.tsx
 * - components/promo/promo-modal.tsx
 * - components/promo/promo-callout.tsx
 * - References in layout.tsx and page.tsx
 */

import { THE_CONSULTATION } from '@/lib/official-links'
import { getPromoMessaging, isPreRelease, getReleaseDateISO } from '@/lib/campaign-timing'

const promoMessaging = getPromoMessaging()

export const PROMO_ENABLED = true

export const PROMO_CONFIG = {
  // EP Details
  title: THE_CONSULTATION.title,
  artist: 'Trey Trizzy',
  type: 'EP',
  releaseDate: 'April 23',
  releaseDateFull: new Date('2026-04-23T00:00:00-05:00'),
  countdownTarget: '2026-04-23T05:00:00Z', // Midnight CT in UTC
  
  // Cover Art
  coverImage: THE_CONSULTATION.coverImage,
  
  // Copy (date-aware)
  tagline: isPreRelease() ? 'New EP' : 'New EP Available',
  bannerText: promoMessaging.bannerText,
  modalHeadline: promoMessaging.modalHeadline,
  modalSubtext: promoMessaging.modalSubtext,
  
  // CTA (set to null if no destination yet)
  ctaText: promoMessaging.ctaText,
  ctaUrl: null as string | null, // Set to pre-save URL when available
  
  // Behavior (countdown only shows before release)
  showBanner: true,
  showModal: true,
  showCallouts: true,
  showCountdown: promoMessaging.showCountdown, // Automatically hidden after release
  modalDelayMs: 3000, // 3 second delay before showing modal
  dismissKey: 'trey-trizzy-consultation-promo-dismissed',
}

export type PromoConfig = typeof PROMO_CONFIG
