import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { adminAuth } from '@/lib/firebase/server'

export async function POST(request: NextRequest) {
  const { token } = await request.json()

  try {
    await adminAuth.verifyIdToken(token)

    const response = NextResponse.json({ success: true })

    response.cookies.set('firebase_token', token, {
      httpOnly: true,
      secure: false,
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    })

    return response
  } catch {
    return NextResponse.json({ error: 'Invalid token' }, { status: 401 })
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true })
  response.cookies.delete('firebase_token')
  return response
}
