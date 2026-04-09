/**
 * Temporary Promotional Configuration
 * 
 * This file centralizes all promotional content for easy management.
 * To disable promotions, set PROMO_ENABLED to false.
 * 
 * After the release date (April 23), this can be safely removed along with:
 * - components/promo/promo-banner.tsx
 * - components/promo/promo-modal.tsx
 * - components/promo/promo-callout.tsx
 * - References in layout.tsx and page.tsx
 */

export const PROMO_ENABLED = true

export const PROMO_CONFIG = {
  // EP Details
  title: 'The Consultation',
  artist: 'Trey Trizzy',
  type: 'EP',
  releaseDate: 'April 23',
  releaseDateFull: new Date('2026-04-23'),
  
  // Cover Art
  coverImage: '/images/releases/the-consultation.jpeg',
  
  // Copy
  tagline: 'New EP',
  bannerText: 'The Consultation — New EP Coming April 23',
  modalHeadline: 'New Music Loading',
  modalSubtext: 'The wait is almost over.',
  
  // CTA (set to null if no destination yet)
  ctaText: 'Coming April 23',
  ctaUrl: null as string | null, // Set to pre-save URL when available
  
  // Behavior
  showBanner: true,
  showModal: true,
  showCallouts: true,
  modalDelayMs: 3000, // 3 second delay before showing modal
  dismissKey: 'trey-trizzy-consultation-promo-dismissed',
}

export type PromoConfig = typeof PROMO_CONFIG
