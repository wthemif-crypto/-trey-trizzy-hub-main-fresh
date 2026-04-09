import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getVideoById, videos } from '@/lib/data'
import { createClient } from '@/lib/supabase/server'
import { VideoPlayer } from '@/components/watch/video-player'
import { DynamicVideoPlayer } from '@/components/watch/dynamic-video-player'
import { RelatedVideos } from '@/components/watch/related-videos'
import { Footer } from '@/components/layout/footer'

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  
  // Check static videos first
  const video = getVideoById(id)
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

export async function generateStaticParams() {
  return videos.map((video) => ({
    id: video.id,
  }))
}

export default async function VideoPage({ params }: Props) {
  const { id } = await params
  
  // Check static videos first
  const video = getVideoById(id)
  if (video) {
    const relatedVideos = videos.filter(v => v.id !== id).slice(0, 4)
    return (
      <>
        <VideoPlayer video={video} />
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
