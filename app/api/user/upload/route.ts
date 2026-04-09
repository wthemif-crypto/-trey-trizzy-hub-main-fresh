import { put } from '@vercel/blob'
import { type NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    // Verify user is authenticated via Supabase
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    // Validate file size (max 10MB)
    const maxSize = 10 * 1024 * 1024
    if (file.size > maxSize) {
      return NextResponse.json({ error: 'File too large. Max size is 10MB' }, { status: 400 })
    }

    // Create a unique filename with user ID prefix for organization
    const timestamp = Date.now()
    const uniqueFilename = `users/${user.id}/${timestamp}-${file.name}`

    // Upload to private blob storage
    const blob = await put(uniqueFilename, file, {
      access: 'private',
    })

    // Store upload record in database
    const { data: uploadRecord, error: dbError } = await supabase
      .from('uploads')
      .insert({
        filename: file.name,
        pathname: blob.pathname,
        content_type: file.type,
        size: file.size,
        folder: `users/${user.id}`,
        user_id: user.id,
        is_public: false,
      })
      .select()
      .single()

    if (dbError) {
      console.error('Database error saving user upload:', dbError)
    }

    // Return the pathname for use with the file delivery route
    return NextResponse.json({ 
      pathname: blob.pathname,
      contentType: blob.contentType,
      size: file.size,
      uploadId: uploadRecord?.id || null,
    })
  } catch (error) {
    console.error('User upload error:', error)
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 })
  }
}
