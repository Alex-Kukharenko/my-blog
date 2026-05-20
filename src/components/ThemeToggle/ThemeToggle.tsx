'use client'

import { useTheme } from '@/hooks/useTheme'
import styles from './ThemeToggle.module.css'

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <button className={styles.button} onClick={toggleTheme}>
      {isDark ? '☀️' : '🌙'}
    </button>
  )
}
