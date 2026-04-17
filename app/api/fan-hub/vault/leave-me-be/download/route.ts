import { createReadStream } from 'fs'
import { stat } from 'fs/promises'
import path from 'path'
import { Readable } from 'stream'
import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export const runtime = 'nodejs'

const downloadCookieName = 'leave-me-be-download'
const audioPath = path.join(
  process.cwd(),
  'private-media',
  'fan-hub',
  'leave-me-be',
  'audio.wav',
)

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const hasClaimedDownload =
      user.user_metadata?.leave_me_be_downloaded === true ||
      user.user_metadata?.leave_me_be_downloaded === 'true'

    if (hasClaimedDownload || request.cookies.get(downloadCookieName)?.value) {
      return new NextResponse('Download already claimed', { status: 403 })
    }

    const fileStats = await stat(audioPath)
    const stream = createReadStream(audioPath)

    const { error: updateError } = await supabase.auth.updateUser({
      data: {
        ...(user.user_metadata || {}),
        leave_me_be_downloaded: true,
      },
    })

    if (updateError) {
      console.error('Failed to record Leave Me Be download claim:', updateError)
      return new NextResponse('Unable to record download claim', { status: 500 })
    }

    const response = new NextResponse(Readable.toWeb(stream) as ReadableStream, {
      headers: {
        'Cache-Control': 'private, no-store',
        'Content-Length': String(fileStats.size),
        'Content-Type': 'audio/wav',
        'Content-Disposition': 'attachment; filename="Leave-Me-Be.wav"',
      },
    })

    response.cookies.set({
      name: downloadCookieName,
      value: '1',
      path: '/',
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 365,
    })

    return response
  } catch (error) {
    console.error('Failed to serve Leave Me Be download:', error)
    return new NextResponse('Not found', { status: 404 })
  }
}
