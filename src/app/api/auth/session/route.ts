import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { adminAuth } from '@/lib/firebase/server'

export async function POST(request: NextRequest) {
  const { token } = await request.json()

  console.log('🔑 Token received, verifying...')

  try {
    // добавляем таймаут 10 секунд
    const decoded = await Promise.race([
      adminAuth.verifyIdToken(token),
      new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout')), 10000)),
    ])

    console.log('✅ Token verified:', (decoded as { uid: string }).uid)

    const response = NextResponse.json({ success: true })
    response.cookies.set('firebase_token', token, {
      httpOnly: true,
      secure: false,
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    })

    return response
  } catch (err) {
    console.log('❌ Error:', err)
    return NextResponse.json({ error: 'Invalid token' }, { status: 401 })
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true })
  response.cookies.delete('firebase_token')
  return response
}
