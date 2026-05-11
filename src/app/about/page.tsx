// app/about/page.tsx
import Link from 'next/link'
import styles from './About.module.css'

export const metadata = {
  title: 'О проекте',
  description: 'Что такое этот блог и зачем он существует',
}

export default function AboutPage() {
  return (
    <main className={styles.container}>
      <h1 className={styles.heading}>О проекте</h1>
      <p className={styles.subtitle}>Несколько слов о том, зачем это всё</p>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Что это</h2>
        <p className={styles.text}>
          Личный блог о технологиях, саморазвитии, путешествиях и стиле жизни.
        </p>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Зачем</h2>
        <p className={styles.text}>
          Место где я думаю вслух, делюсь находками и фиксирую то что кажется важным.
        </p>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Автор</h2>
        <p className={styles.text}>Напиши сюда что хочешь рассказать о себе.</p>
      </div>

      <Link href="/" className={styles.back}>
        ← На главную
      </Link>
    </main>
  )
}
