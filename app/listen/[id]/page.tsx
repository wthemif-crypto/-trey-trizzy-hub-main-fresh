import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getReleaseById, getTracksByReleaseId, releases } from '@/lib/data'
import { ReleaseDetail } from '@/components/listen/release-detail'
import { Footer } from '@/components/layout/footer'

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const release = getReleaseById(id)
  
  if (!release) {
    return { title: 'Release Not Found' }
  }

  return {
    title: release.title,
    description: release.description || `Listen to ${release.title} by Trey Trizzy`,
  }
}

export async function generateStaticParams() {
  return releases.map((release) => ({
    id: release.id,
  }))
}

export default async function ReleasePage({ params }: Props) {
  const { id } = await params
  const release = getReleaseById(id)
  
  if (!release) {
    notFound()
  }

  const tracks = getTracksByReleaseId(id)

  return (
    <>
      <ReleaseDetail release={release} tracks={tracks} />
      <Footer />
    </>
  )
}
