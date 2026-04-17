import type { Release, Track } from '@/types'

const STATIC_DATE = new Date('2024-01-01T00:00:00.000Z')

export const leaveMeBeExclusiveHref = '/fan-hub/vault/leave-me-be'

const leaveMeBeExclusiveTrackBase: Track = {
  id: 'vault-leave-me-be-track',
  title: 'Leave Me Be',
  duration: 235,
  trackNumber: 1,
  audioUrl: '/api/fan-hub/vault/leave-me-be/audio',
  isExplicit: false,
  releaseId: 'vault-leave-me-be',
  isPublic: false,
  isMembersOnly: true,
}

export const leaveMeBeExclusiveTrack: Track = leaveMeBeExclusiveTrackBase

export const leaveMeBeExclusiveRelease: Release = {
  id: 'vault-leave-me-be',
  title: 'Leave Me Be',
  type: 'single',
  releaseDate: new Date('2026-04-15T00:00:00.000Z'),
  coverArtUrl: '/api/fan-hub/vault/leave-me-be/cover',
  description:
    "A Fan Hub Vault exclusive from the album sessions. It did not make the album, but it still deserved a room of its own before the outside world ever got a shot at it.",
  tracks: [leaveMeBeExclusiveTrackBase],
  streamingLinks: {},
  isFeatured: false,
  isPublic: false,
  mood: ['Vault Exclusive', 'Album Sessions', 'Members Only'],
  createdAt: STATIC_DATE,
  updatedAt: STATIC_DATE,
}

export const leaveMeBeExclusiveCopy = {
  eyebrow: 'Vault Exclusive',
  kicker: 'Before the album lands',
  headline: 'A cut that missed the album, but not the room.',
  deck:
    "Leave Me Be lives in Fan Hub Vault because it still carries too much weight to stay buried. It did not make the final album, but it still belongs close to the people paying attention before the public moment arrives.",
  note:
    "This is the kind of record that makes sense in a smaller room first: less rollout, more residue, more of the feeling before it gets flattened by the timeline.",
  bullets: [
    'Members-only first listen',
    'A record left off the album',
    'Private vault access before the public drop',
  ],
}
