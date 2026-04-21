import {
  Bell,
  FileCog,
  MailPlus,
  PencilRuler,
  UploadCloud,
} from 'lucide-react'

export const phaseOneQuickActions = [
  {
    label: 'Send blast',
    description: 'Jump into the existing email blast workflow and keep the AI drafting assistant in the loop.',
    href: '/admin/email-blasts',
    icon: MailPlus,
  },
  {
    label: 'Edit homepage',
    description: 'Review current messaging, featured content, and public-facing structure before a live update.',
    href: '/admin/content',
    icon: PencilRuler,
  },
  {
    label: 'Upload media',
    description: 'Open the current media tools for covers, promo assets, logos, and visual support files.',
    href: '/admin/media',
    icon: UploadCloud,
  },
  {
    label: 'Toggle site mode',
    description: 'Stage maintenance, update messaging, or a temporary public-facing notice without touching auth.',
    href: '/admin/site-controls',
    icon: FileCog,
  },
]

export const dashboardWeeklyFocus = [
  'Homepage hero messaging is ready for your next campaign push.',
  'The Consultation rollout remains hidden until you choose to go live.',
  'Email Studio stays connected to the existing blast workflow and AI draft assistant.',
]

export const dashboardRolloutItems = [
  'Homepage feature shelf needs a final release image pass.',
  'Go Live controls are staged for hidden tabs and rollout timing.',
  'SEO page copy review is ready before the next public push.',
]

export const canonicalSectionCards = {
  audience: {
    title: 'Audience',
    description: 'This is where Trey can understand who is joining the world, how fans entered, and which supporters are most ready for direct outreach.',
  },
  community: {
    title: 'Community',
    description: 'Moderation, featured supporters, and profile activity all live here in a cleaner artist-facing community layer.',
  },
  email: {
    title: 'Email Studio',
    description: 'Campaign planning, AI writing support, and existing blast operations stay central here without changing the current backend flow.',
  },
  content: {
    title: 'Site Content',
    description: 'Safe-to-edit homepage language, campaign copy, and storytelling layers can be reviewed here while locked structural labels stay protected.',
  },
  banners: {
    title: 'Popups & Banners',
    description: 'Temporary public messaging, release notices, and update banners can be staged here before they are wired to live controls.',
  },
  analytics: {
    title: 'Analytics',
    description: 'Traffic, signup, and engagement views are staged here with hybrid placeholders so real metrics can be wired in later.',
  },
  seo: {
    title: 'SEO & Search',
    description: 'Metadata, indexing posture, and page-level search readiness are organized here in a way that is easy to scan before going live.',
  },
  users: {
    title: 'Admin Users',
    description: 'Roles, permissions, and security posture can be reviewed here without altering the current authentication system.',
  },
}

export const mockAudienceRows = [
  {
    name: 'Jordan Fields',
    email: 'jordan@example.com',
    signupDate: 'Apr 18',
    source: 'Homepage signup',
    tags: 'Early Supporter',
    status: 'Subscribed',
    engagement: 'High',
  },
  {
    name: 'Maya Brooks',
    email: 'maya@example.com',
    signupDate: 'Apr 17',
    source: 'Release pre-save',
    tags: 'Release Hype',
    status: 'Subscribed',
    engagement: 'Medium',
  },
]

export const mockCommunityProfiles = [
  {
    name: 'Avery Cole',
    handle: '@averycole',
    title: 'Producer',
    bio: 'Frequently active on release posts and consistently boosts comment quality around new drops.',
    status: 'Featured',
  },
  {
    name: 'Nina Ross',
    handle: '@ninaross',
    title: 'Super Fan',
    bio: 'Shows up early on announcements, amplifies campaign links, and helps keep community energy positive.',
    status: 'Active',
  },
]

export const mockAiPrompts = [
  'Write a release announcement',
  'Rewrite this to feel more personal',
  'Make this more hype',
  'Shorten this',
  'Improve the CTA',
  'Write a maintenance/update message',
]

export const mockGoLiveTracks = Array.from({ length: 12 }, (_, index) => ({
  track: `${index + 1}. Track slot ${index + 1}`,
  status: index < 3 ? 'Ready' : 'Draft',
}))

export const mockAdminUsers = [
  { name: 'Trey Trizzy', role: 'Owner', access: 'Full control', status: 'Active' },
  { name: 'Campaign Lead', role: 'Email Manager', access: 'Email Studio + audience', status: 'Active' },
  { name: 'Content Editor', role: 'Editor', access: 'Content + releases', status: 'Invite pending' },
]

export const mockSiteModes = [
  { label: 'Live mode', description: 'Fans see the full public site.', active: true },
  { label: 'Maintenance mode', description: 'Use for downtime, fixes, or controlled blackouts.', active: false },
  { label: 'Update mode', description: 'Use while staging visible refreshes and rollout changes.', active: false },
  { label: 'Partial downtime', description: 'Keep some surfaces up while isolating a problem area.', active: false },
]

export const mockBannerStates = [
  { label: 'Homepage release banner', status: 'Active', icon: Bell },
  { label: 'Temporary downtime popup', status: 'Inactive', icon: FileCog },
]
