import { createReadStream } from 'fs'
import { stat } from 'fs/promises'
import path from 'path'
import { Readable } from 'stream'
import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export const runtime = 'nodejs'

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

    const fileStats = await stat(audioPath)
    const range = request.headers.get('range')

    if (range) {
      const matches = /bytes=(\d+)-(\d*)/.exec(range)

      if (!matches) {
        return new NextResponse('Invalid range', { status: 416 })
      }

      const start = Number(matches[1])
      const requestedEnd = matches[2] ? Number(matches[2]) : fileStats.size - 1
      const end = Math.min(requestedEnd, fileStats.size - 1)

      if (Number.isNaN(start) || Number.isNaN(end) || start > end) {
        return new NextResponse('Invalid range', { status: 416 })
      }

      const stream = createReadStream(audioPath, { start, end })

      return new NextResponse(Readable.toWeb(stream) as ReadableStream, {
        status: 206,
        headers: {
          'Accept-Ranges': 'bytes',
          'Cache-Control': 'private, no-store',
          'Content-Length': String(end - start + 1),
          'Content-Range': `bytes ${start}-${end}/${fileStats.size}`,
          'Content-Type': 'audio/wav',
        },
      })
    }

    const stream = createReadStream(audioPath)

    return new NextResponse(Readable.toWeb(stream) as ReadableStream, {
      headers: {
        'Accept-Ranges': 'bytes',
        'Cache-Control': 'private, no-store',
        'Content-Length': String(fileStats.size),
        'Content-Type': 'audio/wav',
      },
    })
  } catch (error) {
    console.error('Failed to serve Leave Me Be audio:', error)
    return new NextResponse('Not found', { status: 404 })
  }
}
