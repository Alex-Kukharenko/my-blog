'use client'

import { useRouter } from 'next/navigation'
import { firebaseClientAuth } from '@/lib/firebase/client'
import { signOut } from 'firebase/auth'
import styles from './LogoutButton.module.css'

export default function LogoutButton() {
  const router = useRouter()

  async function handleLogout() {
    await signOut(firebaseClientAuth)
    await fetch('/api/auth/session', { method: 'DELETE' })

    router.push('/auth/login')
  }

  return (
    <button className={styles.button} onClick={handleLogout}>
      🚪 Выйти
    </button>
  )
}
