'use client'

import { useSaved } from '@/hooks/useSaved'
import styles from './SaveButton.module.css'

type Props = {
  slug: string
}

export default function SaveButton({ slug }: Props) {
  const { isSaved, toggleSaved } = useSaved(slug)

  return (
    <button
      className={`${styles.button} ${isSaved ? styles.saved : ''}`}
      onClick={() => toggleSaved(slug)}
    >
      {isSaved ? '🔖 Сохранено' : '📌 Сохранить'}
    </button>
  )
}
