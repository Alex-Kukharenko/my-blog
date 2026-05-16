'use client'

import { useState, useEffect } from 'react'
import { useLikes } from '@/hooks/useLikes'
import styles from './LikeButton.module.css'

type Props = {
  slug: string
}

export default function LikeButton({ slug }: Props) {
  const { likes, addLike } = useLikes(slug)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <button className={styles.button} disabled>
        ❤️ 0
      </button>
    )
  }

  return (
    <button className={styles.button} onClick={() => addLike(slug)}>
      <span className={styles.icon}>❤️</span>
      <span className={styles.count}>{likes}</span>
    </button>
  )
}
