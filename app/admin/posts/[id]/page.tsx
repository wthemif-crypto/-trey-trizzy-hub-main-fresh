import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { PostForm } from '@/components/admin/post-form'
import { AdminEditorFrame } from '@/components/admin/admin-editor-frame'

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()

  const { data: post, error } = await supabase
    .from('posts')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !post) {
    notFound()
  }

  return (
    <AdminEditorFrame
      backHref="/admin/posts"
      eyebrow="Site Content"
      title="Edit Post"
      description={`Update "${post.title}" inside the rebuilt admin shell while preserving the current post edit and save workflow.`}
      status={post.is_published ? 'Published' : 'Draft'}
    >
      <PostForm post={post} />
    </AdminEditorFrame>
  )
}
