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
      `Sign up free. Get the new ${releaseType} early, exclusive tracks, and direct updates.`,
    primaryCta: 'Join free',
    authenticatedCta: 'Go to Fan Hub',
    signInCta: 'Already a member? Sign in',
  },

  featuredBenefit: {
    label: 'Early access',
    headline: `Be first to hear ${releaseLabel}.`,
    description:
      'Members get new music before anyone else, plus exclusive tracks you can not find anywhere else.',
  },

  benefits: [
    {
      title: 'Hear it first',
      desc: 'New music hits your inbox before it goes public.',
      icon: Headphones,
    },
    {
      title: 'Exclusive tracks',
      desc: 'Download songs that are only available to members.',
      icon: Sparkles,
    },
    {
      title: 'Behind the music',
      desc: 'Notes, videos, and stories about how the songs were made.',
      icon: Globe,
    },
    {
      title: 'Direct updates',
      desc: 'Hear about releases and shows straight from Trey.',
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
      `Fan Access is free and gives you early music, exclusive tracks, and updates before they go public.`,
  },

  signup: {
    headline: `Get ${releaseLabel} first`,
    subheadline:
      `Join free to hear new music early and get exclusive tracks only available to members.`,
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
      'Check your email to confirm. Once you do, you will get new music and updates before anyone else.',
    button: 'Go to Fan Access',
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
