import { put } from '@vercel/blob'
import { type NextRequest, NextResponse } from 'next/server'
import { getAdminSession } from '@/lib/admin-auth'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    const formData = await request.formData()
    const file = formData.get('file') as File
    const folder = formData.get('folder') as string || 'uploads'
    const description = formData.get('description') as string || null
    const normalizedFolder = folder.trim().replace(/^\/+|\/+$/g, '') || 'uploads'
    const isProfileUpload =
      normalizedFolder === 'profile' || normalizedFolder.startsWith('profile/')

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    if (isProfileUpload) {
      if (!user) {
        return NextResponse.json({ error: 'You need to be signed in to upload a profile image' }, { status: 401 })
      }
    } else {
      const session = await getAdminSession()
      if (!session) {
        return NextResponse.json({ error: 'Unauthorized - Admin access required' }, { status: 401 })
      }
    }

    if (isProfileUpload && !file.type.startsWith('image/')) {
      return NextResponse.json({ error: 'Profile images must be image files' }, { status: 400 })
    }

    // Generate unique filename
    const timestamp = Date.now()
    const filename = `${normalizedFolder}/${timestamp}-${file.name}`

    // Upload to Vercel Blob (public access for media files)
    const blob = await put(filename, file, {
      access: 'public',
    })

    // Store upload record in Supabase database
    const { data: uploadRecord, error: dbError } = await supabase
      .from('uploads')
      .insert({
        filename: file.name,
        pathname: blob.pathname,
        content_type: file.type,
        size: file.size,
        folder: normalizedFolder,
        is_public: true,
        user_id: user?.id ?? null,
        description,
      })
      .select()
      .single()

    if (dbError) {
      console.error('Database error saving upload:', dbError)
      // Still return success since file was uploaded, just log the DB error
    }

    return NextResponse.json({
      url: blob.url,
      pathname: blob.pathname,
      contentType: file.type,
      size: file.size,
      uploadId: uploadRecord?.id || null,
    })
  } catch (error) {
    console.error('Upload error:', error)
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: `Upload failed: ${errorMessage}` }, { status: 500 })
  }
}
