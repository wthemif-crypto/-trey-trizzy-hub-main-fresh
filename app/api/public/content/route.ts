import { NextRequest, NextResponse } from 'next/server'
import { getPublicContent, type DBContent } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl
    const type = searchParams.get('type') as 'video' | 'photo' | 'music' | null
    
    let content: DBContent[] = []
    
    if (type) {
      content = await getPublicContent(type)
    } else {
      // Fetch all types
      const [videos, photos, music] = await Promise.all([
        getPublicContent('video'),
        getPublicContent('photo'),
        getPublicContent('music'),
      ])
      content = [...videos, ...photos, ...music]
    }
    
    return NextResponse.json({ content })
  } catch (error) {
    console.error('Error fetching public content:', error)
    return NextResponse.json({ error: 'Failed to fetch content' }, { status: 500 })
  }
}
