import type { Metadata } from 'next'
import styles from './Layout.module.css'
import type { PropsWithChildren } from 'react'
import Header from '@/components/Header/Header'
import StoreHydration from '@/components/StoreHydration/StoreHydration'
import ThemeProvider from '@/components/ThemeProvider/ThemeProvider'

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
      <ThemeProvider />
      <StoreHydration />
      <Header />

      <div className={styles.layout}>
        <aside className={styles.sidebar}>{sidebar}</aside>
        <main className={styles.main}>{children}</main>
      </div>

      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} Мой блог</p>
      </footer>
    </>
  )
}
