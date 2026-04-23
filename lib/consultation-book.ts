import consultationBookData from '@/data/consultation/consultation-book.json'

export type ConsultationTrack = {
  number: string
  code: string
  title: string
  slug: string
  style: string
  endingStyle: string
  lyrics: string
  altEndingSnippet: string
  image: string
  philosophyLine: string
  philosophyLines: string[]
}

const tracks = consultationBookData.tracks as ConsultationTrack[]

export const CONSULTATION_BOOK = {
  ...consultationBookData,
  tracks,
}

export const CONSULTATION_PREVIEW_TRACKS = tracks.slice(0, 4)

export function getConsultationTrack(slug: string) {
  return tracks.find((track) => track.slug === slug)
}
