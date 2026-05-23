'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'
import { firebaseClientAuth } from '@/lib/firebase/client'
import styles from './RegisterForm.module.css'

export default function RegisterForm() {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    const name = formData.get('name') as string
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    try {
      const userCredential = await createUserWithEmailAndPassword(
        firebaseClientAuth,
        email,
        password,
      )

      await updateProfile(userCredential.user, {
        displayName: name,
      })

      const token = await userCredential.user.getIdToken(true)

      await fetch('/api/auth/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      })

      router.push('/admin')
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.field}>
        <label className={styles.label}>Имя</label>
        <input
          className={styles.input}
          name="name"
          type="text"
          placeholder="Иван Иванов"
          required
        />
      </div>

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
          placeholder="Минимум 6 символов"
          required
          minLength={6}
        />
      </div>

      <button type="submit" className={styles.button} disabled={loading}>
        {loading ? 'Регистрация...' : 'Зарегистрироваться'}
      </button>
    </form>
  )
}
