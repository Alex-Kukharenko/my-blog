'use client'

import { useState } from 'react'
import { revalidateBlog, revalidateByTag } from '@/app/admin/actions'
import styles from './RevalidateButton.module.css'

export default function RevalidateButton() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle')

  async function handleClick() {
    setStatus('loading')

    await revalidateByTag('posts')
    await revalidateBlog()

    setStatus('done')
    setTimeout(() => setStatus('idle'), 2000)
  }

  return (
    <button className={styles.button} onClick={handleClick} disabled={status === 'loading'}>
      {status === 'idle' && '🔄 Обновить кэш'}
      {status === 'loading' && 'Обновление...'}
      {status === 'done' && '✅ Обновлено!'}
    </button>
  )
}
