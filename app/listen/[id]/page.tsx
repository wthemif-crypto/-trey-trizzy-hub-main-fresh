import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ReleaseDetail } from '@/components/listen/release-detail'
import { Footer } from '@/components/layout/footer'
import { getPublicReleaseById, getReleases } from '@/lib/data-service'
import { buildReleaseMetadata, buildReleaseStructuredData } from '@/lib/release-seo'

interface Props {
  params: Promise<{ id: string }>
}

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const release = await getPublicReleaseById(id)
  
  if (!release) {
    return {
      title: 'Release Not Found',
      robots: {
        index: false,
        follow: false,
      },
    }
  }

  return buildReleaseMetadata(release)
}

export async function generateStaticParams() {
  const releases = await getReleases()

  return releases.map((release) => ({
    id: release.id,
  }))
}

export default async function ReleasePage({ params }: Props) {
  const { id } = await params
  const release = await getPublicReleaseById(id)
  
  if (!release) {
    notFound()
  }

  const structuredData = buildReleaseStructuredData(release, release.tracks)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <ReleaseDetail release={release} tracks={release.tracks} />
      <Footer />
    </>
  )
}
