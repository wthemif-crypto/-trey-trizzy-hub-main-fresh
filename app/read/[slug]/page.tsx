import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPostBySlug, getReleaseById, posts } from '@/lib/data'
import { PostContent } from '@/components/read/post-content'
import { Footer } from '@/components/layout/footer'
import type { Post } from '@/types'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    return { title: 'Post Not Found' }
  }

  return {
    title: post.seoTitle ?? post.title,
    description: post.seoDescription ?? post.excerpt,
  }
}

export async function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const relatedRelease = post.relatedReleaseId ? getReleaseById(post.relatedReleaseId) : null
  const relatedPosts = posts
    .filter((candidate) => candidate.slug !== post.slug)
    .filter((candidate) =>
      candidate.relatedReleaseId === post.relatedReleaseId ||
      candidate.category === post.category ||
      candidate.articleType === post.articleType
    )
    .slice(0, 3)

  return (
    <>
      <PostContent post={post} relatedRelease={relatedRelease} relatedPosts={relatedPosts} />
      <Footer />
    </>
  )
}
