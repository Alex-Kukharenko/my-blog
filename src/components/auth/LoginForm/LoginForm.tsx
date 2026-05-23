'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { firebaseClientAuth } from '@/lib/firebase/client'
import styles from './LoginForm.module.css'

export default function LoginForm() {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    try {
      // логинимся через Firebase Auth
      const userCredential = await signInWithEmailAndPassword(firebaseClientAuth, email, password)

      // получаем токен
      const token = await userCredential.user.getIdToken()

      // сохраняем в cookie через API
      await fetch('/api/auth/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      })

      router.push('/admin')
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError('Неверный email или пароль')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.field}>
        <label className={styles.label}>Email</label>
        <input
          className={styles.input}
          name="email"
          type="email"
          placeholder="your@email.com"
          required
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Пароль</label>
        <input
          className={styles.input}
          name="password"
          type="password"
          placeholder="Введите пароль"
          required
        />
      </div>

      <button type="submit" className={styles.button} disabled={loading}>
        {loading ? 'Входим...' : 'Войти'}
      </button>
    </form>
  )
}
