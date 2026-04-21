import { PostForm } from '@/components/admin/post-form'
import { AdminEditorFrame } from '@/components/admin/admin-editor-frame'

export default function NewPostPage() {
  return (
    <AdminEditorFrame
      backHref="/admin/posts"
      eyebrow="Site Content"
      title="Write Post"
      description="Create a new blog post inside the rebuilt admin shell without changing the current post creation workflow."
      status="New Draft"
    >
      <PostForm />
    </AdminEditorFrame>
  )
}
