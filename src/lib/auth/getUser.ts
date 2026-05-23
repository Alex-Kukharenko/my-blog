import { adminAuth } from '@/lib/firebase/server'
import { cookies } from 'next/headers'

export type AuthUser = {
  uid: string
  email: string | null
  displayName: string | null
}

export async function getUser(): Promise<AuthUser | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get('firebase_token')?.value

  if (!token) return null

  try {
    const decoded = await adminAuth.verifyIdToken(token)
    return {
      uid: decoded.uid,
      email: decoded.email ?? null,
      displayName: decoded.name ?? null,
    }
  } catch {
    return null
  }
}
