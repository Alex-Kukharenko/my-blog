import type { Metadata } from 'next'
import Link from 'next/link'
import styles from './Layout.module.css'
import '@/app/globals.css'
import type { PropsWithChildren } from 'react'

type Props = PropsWithChildren<{
  sidebar: React.ReactNode
}>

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

export default function RootLayout({ children, sidebar }: Props) {
  return (
    <>
      <header className={styles.header}>
        <nav className={styles.nav}>
          <Link href="/" className={styles.logo}>
            Мой блог
          </Link>
          <Link href="/blog" className={styles.navLink}>
            Все статьи
          </Link>
          <Link href="/blog/categories" className={styles.navLink}>
            Категории
          </Link>
          <Link href="/about" className={styles.navLink}>
            О проекте
          </Link>
        </nav>
      </header>

      <div className={styles.layout}>
        {sidebar}
        <main className={styles.main}>{children}</main>
      </div>

      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} Мой блог</p>
      </footer>
    </>
  )
}
