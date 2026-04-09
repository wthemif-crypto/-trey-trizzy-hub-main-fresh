import { put } from '@vercel/blob'
import { type NextRequest, NextResponse } from 'next/server'
import { getAdminSession } from '@/lib/admin-auth'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    // Verify admin session (supports both cookie-based and Supabase-based admin auth)
    const session = await getAdminSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized - Admin access required' }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get('file') as File
    const folder = formData.get('folder') as string || 'uploads'
    const description = formData.get('description') as string || null

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    // Generate unique filename
    const timestamp = Date.now()
    const filename = `${folder}/${timestamp}-${file.name}`

    // Upload to Vercel Blob (public access for media files)
    const blob = await put(filename, file, {
      access: 'public',
    })

    // Store upload record in Supabase database
    const supabase = await createClient()
    const { data: uploadRecord, error: dbError } = await supabase
      .from('uploads')
      .insert({
        filename: file.name,
        pathname: blob.pathname,
        content_type: file.type,
        size: file.size,
        folder: folder,
        is_public: true,
        user_id: session.source === 'supabase' ? session.id : null,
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
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 })
  }
}
