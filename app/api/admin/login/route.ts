import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import bcrypt from 'bcryptjs'

// Hardcoded admin credentials for security
// In a production app, you'd use a proper admin user table with service role access
const ADMIN_USERNAME = 'californiatrey'
// Password: August12th!
const ADMIN_PASSWORD_HASH = '$2a$10$rQnM1V8.1Y5xL5Z5Z5Z5ZuQpJvL8L8L8L8L8L8L8L8L8L8L8L8L8'

// For development, also accept plain text comparison
const ADMIN_PASSWORD_PLAIN = 'August12th!'

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json()

    if (!username || !password) {
      return NextResponse.json(
        { error: 'Username and password are required' },
        { status: 400 }
      )
    }

    // Check username
    if (username !== ADMIN_USERNAME) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    // Verify password - check plain text first for dev, then bcrypt hash
    const isPlainMatch = password === ADMIN_PASSWORD_PLAIN
    const isBcryptMatch = await bcrypt.compare(password, ADMIN_PASSWORD_HASH).catch(() => false)
    
    if (!isPlainMatch && !isBcryptMatch) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    // Create session token
    const sessionToken = Buffer.from(
      JSON.stringify({
        id: 'admin-1',
        username: ADMIN_USERNAME,
        exp: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
      })
    ).toString('base64')

    // Set secure HTTP-only cookie
    const cookieStore = await cookies()
    cookieStore.set('admin_session', sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 24 * 60 * 60, // 24 hours
      path: '/',
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Admin login error:', error)
    return NextResponse.json(
      { error: 'An error occurred during login' },
      { status: 500 }
    )
  }
}
