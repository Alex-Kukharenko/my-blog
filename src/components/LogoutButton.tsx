'use client'

import { useRouter } from 'next/navigation'

export default function LogoutButton() {
  const router = useRouter()

  async function handleLogout() {
    await fetch('/api/logout', { method: 'POST' })
    router.push('/login')
  }

  return (
    <button
      onClick={handleLogout}
      style={{
        background: 'none',
        border: '1px solid var(--color-border)',
        borderRadius: '2px',
        padding: '0.5rem 1rem',
        fontSize: '0.85rem',
        color: 'var(--color-muted)',
        cursor: 'pointer',
        width: '100%',
        transition: 'border-color 0.2s, color 0.2s',
      }}
    >
      🚪 Выйти
    </button>
  )
}
