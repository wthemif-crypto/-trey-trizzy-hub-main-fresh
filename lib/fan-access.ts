import { Headphones, Video, FileText, ShoppingBag, Lock, Sparkles, Crown } from 'lucide-react'
import { CONSULTATION_RELEASE } from '@/lib/consultation-release'

export const FAN_ACCESS_COPY = {
  pageMeta: {
    title: 'Fan Access | The Consultation Premiere',
    description:
      `Create a free account to unlock The Consultation EP. ${CONSULTATION_RELEASE.siteFirstMessage} ${CONSULTATION_RELEASE.streamingLaterMessage}`,
  },

  hero: {
    eyebrow: 'World Premiere',
    headline: 'Unlock The Consultation',
    subheadline:
      `Create a free account to hear The Consultation EP first. ${CONSULTATION_RELEASE.siteFirstMessage} ${CONSULTATION_RELEASE.birthdayLabel}`,
    primaryCta: 'Create Account',
    authenticatedCta: 'Enter The Consultation',
    signInCta: 'Already a member? Sign in',
  },

  featuredBenefit: {
    label: 'Exclusive Premiere',
    headline: 'Hear The Consultation first on TreyTrizzy.com',
    description:
      `The full EP is live on TreyTrizzy.com first. ${CONSULTATION_RELEASE.unlockMessage}`,
  },

  benefits: [
    {
      title: 'Exclusive Premiere Access',
      desc: CONSULTATION_RELEASE.siteFirstMessage,
      icon: Crown,
    },
    {
      title: 'Full EP Stream',
      desc: 'Experience all 12 tracks in full, only on TreyTrizzy.com.',
      icon: Headphones,
    },
    {
      title: 'Birthday Release',
      desc: 'Released on Trey Trizzy\'s birthday and framed like a major premiere event.',
      icon: Sparkles,
    },
    {
      title: 'Direct updates from Trey',
      desc: 'Get release news, drops, and behind-the-scenes content.',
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
      desc: 'Confirm your access and keep the release path open.',
    },
    {
      step: '03',
      title: 'Enter the premiere',
      desc: 'Stream The Consultation before it reaches wider platforms.',
    },
  ],

  why: {
    headline: 'For fans who want more.',
    body:
      'Fan Access is the release gate for The Consultation: free entry, early music, members-only downloads, and direct Trey updates before the public rollout catches up.',
  },

  signup: {
    headline: 'Unlock The Consultation',
    subheadline:
      `Create a free account to hear The Consultation EP first. ${CONSULTATION_RELEASE.streamingLaterMessage}`,
    button: 'Create Account',
    emailLabel: 'Email',
    emailPlaceholder: 'Your email',
    signInText: 'Already a member? Sign in',
  },

  signUpPage: {
    headline: 'Enter The Consultation',
    subheadline:
      `Create your free account to unlock the exclusive premiere. ${CONSULTATION_RELEASE.streamingLaterMessage}`,
    button: 'Create Account',
    emailPlaceholder: 'Your email',
    dayOneHeadline: 'Join for the Premiere',
    dayOneSubtext: `The Consultation is live now. ${CONSULTATION_RELEASE.liveSubMessage}.`,
  },

  signUpSuccess: {
    headline: "You're in",
    body:
      `Welcome to the exclusive premiere. ${CONSULTATION_RELEASE.siteFirstMessage}`,
    button: 'Stream The Consultation',
  },

  faq: [
    {
      q: 'What is The Consultation?',
      a: `The Consultation is Trey Trizzy's new EP — ${CONSULTATION_RELEASE.siteFirstMessage}`,
    },
    {
      q: 'How do I hear it?',
      a: 'Create a free account on TreyTrizzy.com to unlock the full EP stream. Available now.',
    },
    {
      q: 'When does it come to streaming platforms?',
      a: CONSULTATION_RELEASE.streamingLaterMessage,
    },
    {
      q: 'Why is it exclusive here first?',
      a: 'Trey wanted to give fans the first listen through the official site as part of the birthday release event.',
    },
  ],

  loginPage: {
    headline: 'Welcome back',
    subheadline: 'Sign in to unlock The Consultation and move straight into the premiere.',
  },
}
