import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const ADMIN_TOKEN = process.env.ADMIN_TOKEN ?? 'secret123'
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? 'admin123'

export async function POST(request: NextRequest) {
  const { password } = await request.json()

  if (password !== ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Неверный пароль' }, { status: 401 })
  }

  const response = NextResponse.json({ success: true })

  response.cookies.set('admin_token', ADMIN_TOKEN, {
    httpOnly: true,
    secure: false,
    maxAge: 60 * 60 * 24,
    path: '/',
  })

  return response
}
