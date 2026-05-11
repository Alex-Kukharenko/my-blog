import type { Metadata } from 'next'
import Link from 'next/link'
import styles from './Layout.module.css'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://alexk.lightboxapi.ru'),
  title: {
    default: 'Мой блог',
    template: '%s | Мой блог',
  },
  description: 'Блог о технологиях, саморазвитии и путешествиях',
  openGraph: {
    siteName: 'Мой блог',
    locale: 'ru_RU',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <header className={styles.header}>
          <nav className={styles.nav}>
            <Link href="/" className={styles.logo}>
              Мой блог
            </Link>
            <Link href="/blog/categories" className={styles.navLink}>
              Категории
            </Link>
            <Link href="/about" className={styles.navLink}>
              О нас
            </Link>
          </nav>
        </header>

        <main className={styles.main}>{children}</main>

        <footer className={styles.footer}>
          <p>© 2026 Мой блог</p>
        </footer>
      </body>
    </html>
  )
}

