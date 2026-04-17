import { readFile } from 'fs/promises'
import path from 'path'
import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

const coverPath = path.join(
  process.cwd(),
  'private-media',
  'fan-hub',
  'leave-me-be',
  'cover.png',
)

export async function GET() {
  try {
    const file = await readFile(coverPath)

    return new NextResponse(new Uint8Array(file), {
      headers: {
        'Cache-Control': 'private, no-store',
        'Content-Type': 'image/png',
      },
    })
  } catch (error) {
    console.error('Failed to serve Leave Me Be cover:', error)
    return new NextResponse('Not found', { status: 404 })
  }
}
