import { Headphones, Video, FileText, ShoppingBag, Clock, Lock, Sparkles, Globe } from 'lucide-react'
import { PROMO_CONFIG } from '@/lib/promo-config'

const releaseLabel = PROMO_CONFIG.title || 'the next release'
const releaseType = PROMO_CONFIG.type ? PROMO_CONFIG.type.toLowerCase() : 'release'

export const FAN_ACCESS_COPY = {
  pageMeta: {
    title: 'Fan Access',
    description:
      `Join for free to hear ${releaseLabel} first, get exclusive tracks, and stay updated.`,
  },

  hero: {
    eyebrow: 'Free to Join',
    headline: `Hear ${releaseLabel} before anyone else.`,
    subheadline:
      `Join free and unlock early access to the new ${releaseType}, exclusive tracks, direct updates, and members-only drops starting with "Leave Me Be."`,
    primaryCta: 'Join free',
    authenticatedCta: 'Go to Fan Hub',
    signInCta: 'Already a member? Sign in',
  },

  featuredBenefit: {
    label: 'Instant reward',
    headline: `Join free and unlock "Leave Me Be" plus early access to ${releaseLabel}.`,
    description:
      'Fan Access opens the door to free members-only music right away, then keeps you first in line for new drops, private tracks, and direct updates from Trey.',
  },

  benefits: [
    {
      title: 'Early access to new music',
      desc: 'New music reaches you before it moves everywhere else.',
      icon: Headphones,
    },
    {
      title: 'Exclusive tracks',
      desc: 'Hear songs and versions that are not available everywhere.',
      icon: Sparkles,
    },
    {
      title: 'First look at the new era',
      desc: 'Get previews, visuals, and rollout moments as the era unfolds.',
      icon: Globe,
    },
    {
      title: 'Direct updates from Trey',
      desc: 'Get release news, drops, and moves without the noise.',
      icon: Lock,
    },
  ],

  lanes: [
    {
      title: 'Listen',
      desc: 'Stream all the music.',
      icon: Headphones,
      href: '/listen',
    },
    {
      title: 'Watch',
      desc: 'Music videos and performances.',
      icon: Video,
      href: '/watch',
    },
    {
      title: 'Read',
      desc: 'Stories and updates.',
      icon: FileText,
      href: '/read',
    },
    {
      title: 'Merch',
      desc: 'Official gear coming soon.',
      icon: ShoppingBag,
      href: '/merch',
    },
  ],

  steps: [
    {
      step: '01',
      title: 'Sign up free',
      desc: 'Create your account in seconds.',
    },
    {
      step: '02',
      title: 'Check your inbox',
      desc: 'New music and updates come straight to you.',
    },
    {
      step: '03',
      title: 'Hear it first',
      desc: 'Get tracks before they drop everywhere else.',
    },
  ],

  why: {
    headline: 'For fans who want more.',
    body:
      `Fan Access is free and gives you early music, exclusive tracks, members-only downloads, and direct updates before they go public.`,
  },

  signup: {
    headline: `Get ${releaseLabel} first`,
    subheadline:
      `Join free to unlock "Leave Me Be" plus early access to new music, exclusive tracks, and direct updates from Trey.`,
    button: 'Join free',
    emailLabel: 'Email',
    emailPlaceholder: 'Your email',
    signInText: 'Already a member? Sign in',
  },

  signUpPage: {
    headline: 'Join Fan Access',
    subheadline:
      'Free to join. Get early music, exclusive tracks, and updates.',
    button: 'Create account',
    emailPlaceholder: 'Your email',
    dayOneHeadline: 'Join now',
    dayOneSubtext: 'The next release drops soon. Be first to hear it.',
  },

  signUpSuccess: {
    headline: "You're in",
    body:
      'Check your email to confirm your access. Once you do, you are inside the list for "Leave Me Be," early music, exclusive drops, and direct updates before the public sees them.',
    button: 'Back to Fan Access',
  },

  faq: [
    {
      q: 'What is Fan Access?',
      a: "It's a free membership that gets you early music, exclusive tracks, and direct updates from Trey.",
    },
    {
      q: 'What do I get?',
      a: 'New songs before they drop, exclusive tracks only for members, and updates on releases and shows.',
    },
    {
      q: 'Is it free?',
      a: 'Yes. Fan Access is completely free.',
    },
    {
      q: 'Why join now?',
      a: 'The next release is coming soon. Join now to hear it first.',
    },
  ],

  loginPage: {
    headline: 'Welcome back',
    subheadline: 'Sign in to your Fan Access account.',
  },
}
