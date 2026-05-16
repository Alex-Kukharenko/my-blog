'use client'

import { useSyncExternalStore } from 'react'
import { useSaved } from '@/hooks/useSaved'
import styles from './SaveButton.module.css'

type Props = {
  slug: string
}

const useIsMounted = () =>
  useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )

export default function SaveButton({ slug }: Props) {
  const { isSaved, toggleSaved } = useSaved(slug)
  const isMounted = useIsMounted()

  if (!isMounted) {
    return (
      <button className={styles.button} disabled>
        📌 Сохранить
      </button>
    )
  }

  return (
    <button
      className={`${styles.button} ${isSaved ? styles.saved : ''}`}
      onClick={() => toggleSaved(slug)}
    >
      {isSaved ? '🔖 Сохранено' : '📌 Сохранить'}
    </button>
  )
}
