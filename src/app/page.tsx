import Link from 'next/link'
import styles from './Landing.module.css'
import './globals.css'
import { Metadata } from 'next'
import { getPosts, getCategories } from '@/lib/api'
import { pluralize } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Мой блог — главная',
  description:
    'Блог о технологиях, саморазвитии и путешествиях. Без воды — только то что кажется важным.',
  openGraph: {
    title: 'Мой блог',
    description: 'Блог о технологиях, саморазвитии и путешествиях',
    url: '/',
  },
}

export default async function LandingPage() {
  const [posts, categories] = await Promise.all([getPosts(), getCategories()])

  return (
    <div className={styles.container}>
      <main className={styles.hero}>
        <div className={styles.heroInner}>
          <div>
            <span className={styles.label}>Личный блог</span>
            <h1 className={styles.heading}>
              Мысли, <span className={styles.headingItalic}>находки</span> и наблюдения
            </h1>
            <p className={styles.description}>
              Пишу о технологиях, саморазвитии и путешествиях. Без воды — только то, что кажется
              важным.
            </p>
            <div className={styles.actions}>
              <Link href="/blog" className={styles.button}>
                Читать блог
                <span className={styles.buttonArrow}>→</span>
              </Link>
              <Link href="/about" className={styles.link}>
                О проекте
              </Link>
            </div>
          </div>

          <div className={styles.heroStats}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>{posts.length}</span>
              <span className={styles.statLabel}>
                {pluralize(posts.length, 'Статья', 'Статьи', 'Статей')}
              </span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>{categories.length}</span>
              <span className={styles.statLabel}>
                {pluralize(categories.length, 'Тема', 'Темы', 'Тем')}
              </span>
            </div>
          </div>
        </div>
      </main>

      <footer className={styles.footer}>
        <span className={styles.footerText}>© {new Date().getFullYear()} Мой блог</span>
        <Link href="/about" className={styles.footerLink}>
          О проекте
        </Link>
      </footer>
    </div>
  )
}
