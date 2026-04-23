import { NextRequest, NextResponse } from 'next/server'
import { requireAdminAuth } from '@/lib/admin-auth'
import { createAdminClient } from '@/lib/fan-mailing'

export interface FanMail {
  id: string
  user_id: string | null
  subject: string
  message: string
  is_read: boolean
  created_at: string
}

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message
  }

  if (
    typeof error === 'object' &&
    error !== null &&
    'message' in error &&
    typeof (error as { message?: unknown }).message === 'string'
  ) {
    return (error as { message: string }).message
  }

  return 'Unknown error'
}

function isUnauthorizedError(error: unknown) {
  return getErrorMessage(error) === 'Unauthorized'
}

async function parseId(request: NextRequest) {
  const body = await request.json().catch(() => null)
  const id = typeof body?.id === 'string' ? body.id.trim() : ''

  if (!id) {
    return null
  }

  return id
}

export async function GET() {
  try {
    await requireAdminAuth()

    const supabase = createAdminClient()
    const { data, error } = await supabase
      .from('fan_mail')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('[admin-fan-mail] Fetch error:', error)
      return NextResponse.json(
        { error: 'Failed to fetch fan mail.', details: error.message },
        { status: 500 },
      )
    }

    return NextResponse.json({ messages: (data ?? []) as FanMail[] })
  } catch (error) {
    const message = getErrorMessage(error)
    if (isUnauthorizedError(error)) {
      return NextResponse.json(
        { error: 'Unauthorized', details: message },
        { status: 401 },
      )
    }

    console.error('[admin-fan-mail] GET error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch fan mail.', details: message },
      { status: 500 },
    )
  }
}

export async function PATCH(request: NextRequest) {
  try {
    await requireAdminAuth()

    const id = await parseId(request)

    if (!id) {
      return NextResponse.json({ error: 'ID required' }, { status: 400 })
    }

    const supabase = createAdminClient()
    const { data, error } = await supabase
      .from('fan_mail')
      .update({ is_read: true })
      .eq('id', id)
      .select('*')
      .single<FanMail>()

    if (error) {
      console.error('[admin-fan-mail] Mark read error:', error)
      return NextResponse.json(
        { error: 'Failed to mark fan mail as read.', details: error.message },
        { status: 500 },
      )
    }

    return NextResponse.json({ success: true, message: data })
  } catch (error) {
    const message = getErrorMessage(error)
    if (isUnauthorizedError(error)) {
      return NextResponse.json(
        { error: 'Unauthorized', details: message },
        { status: 401 },
      )
    }

    console.error('[admin-fan-mail] PATCH error:', error)
    return NextResponse.json(
      { error: 'Failed to update fan mail.', details: message },
      { status: 500 },
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    await requireAdminAuth()

    const id = await parseId(request)

    if (!id) {
      return NextResponse.json({ error: 'ID required' }, { status: 400 })
    }

    const supabase = createAdminClient()
    const { error } = await supabase
      .from('fan_mail')
      .delete()
      .eq('id', id)

    if (error) {
      console.error('[admin-fan-mail] Delete error:', error)
      return NextResponse.json(
        { error: 'Failed to delete fan mail.', details: error.message },
        { status: 500 },
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    const message = getErrorMessage(error)
    if (isUnauthorizedError(error)) {
      return NextResponse.json(
        { error: 'Unauthorized', details: message },
        { status: 401 },
      )
    }

    console.error('[admin-fan-mail] DELETE error:', error)
    return NextResponse.json(
      { error: 'Failed to delete fan mail.', details: message },
      { status: 500 },
    )
  }
}

