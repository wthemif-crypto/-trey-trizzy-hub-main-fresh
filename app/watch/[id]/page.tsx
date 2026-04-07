import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getVideoById, videos } from '@/lib/data'
import { VideoPlayer } from '@/components/watch/video-player'
import { RelatedVideos } from '@/components/watch/related-videos'
import { Footer } from '@/components/layout/footer'

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const video = getVideoById(id)
  
  if (!video) {
    return { title: 'Video Not Found' }
  }

  return {
    title: video.title,
    description: video.description || `Watch ${video.title} by Trey Trizzy`,
  }
}

export async function generateStaticParams() {
  return videos.map((video) => ({
    id: video.id,
  }))
}

export default async function VideoPage({ params }: Props) {
  const { id } = await params
  const video = getVideoById(id)
  
  if (!video) {
    notFound()
  }

  const relatedVideos = videos.filter(v => v.id !== id).slice(0, 4)

  return (
    <>
      <VideoPlayer video={video} />
      <RelatedVideos videos={relatedVideos} />
      <Footer />
    </>
  )
}
