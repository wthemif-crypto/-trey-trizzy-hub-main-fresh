import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getReleaseById } from '@/lib/data'
import {
  getOfficialTreyTrizzyChannelVideos,
  getOfficialTreyTrizzyVideoById,
} from '@/lib/official-youtube-channel'
import { VideoPlayer } from '@/components/watch/video-player'
import { DynamicVideoPlayer } from '@/components/watch/dynamic-video-player'
import { RelatedVideos } from '@/components/watch/related-videos'
import { Footer } from '@/components/layout/footer'

export const dynamic = 'force-dynamic'

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params

  const video = await getOfficialTreyTrizzyVideoById(id)
  if (video) {
    return {
      title: video.title,
      description: video.description || `Watch ${video.title} by Trey Trizzy`,
    }
  }
  
  // Check database content
  const supabase = await createClient()
  const { data: content } = await supabase
    .from('content')
    .select('title, description')
    .eq('id', id)
    .eq('type', 'video')
    .single()

  if (content) {
    return {
      title: content.title,
      description: content.description || `Watch ${content.title} by Trey Trizzy`,
    }
  }

  return { title: 'Video Not Found' }
}

export default async function VideoPage({ params }: Props) {
  const { id } = await params

  const [video, officialVideos] = await Promise.all([
    getOfficialTreyTrizzyVideoById(id),
    getOfficialTreyTrizzyChannelVideos(),
  ])

  if (video) {
    const relatedVideos = officialVideos.filter((entry) => entry.id !== video.id).slice(0, 4)
    const relatedRelease = video.relatedReleaseId ? getReleaseById(video.relatedReleaseId) : null

    return (
      <>
        <VideoPlayer video={video} relatedRelease={relatedRelease} />
        <RelatedVideos videos={relatedVideos} />
        <Footer />
      </>
    )
  }

  // Check database content
  const supabase = await createClient()
  const { data: content } = await supabase
    .from('content')
    .select('*')
    .eq('id', id)
    .eq('type', 'video')
    .eq('is_published', true)
    .single()

  if (content) {
    return (
      <>
        <DynamicVideoPlayer content={content} />
        <Footer />
      </>
    )
  }

  notFound()
}
