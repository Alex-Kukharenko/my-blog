import type { PropsWithChildren } from 'react'
import Link from 'next/link'
import styles from './Admin.module.css'
import LogoutButton from '@/components/LogoutButton/LogoutButton'

export const metadata = {
  title: {
    default: 'Админка',
    template: '%s | Админка',
  },
}

export default function AdminLayout({ children }: PropsWithChildren) {
  return (
    <div className={styles.wrapper}>
      <aside className={styles.sidebar}>
        <p className={styles.logo}>⚙️ Админка</p>
        <nav className={styles.nav}>
          <Link href="/admin" className={styles.navLink}>
            📋 Все статьи
          </Link>
          <Link href="/admin/new" className={styles.navLink}>
            ✏️ Новая статья
          </Link>
          <Link href="/blog" className={styles.navLink}>
            👁️ Перейти в блог
          </Link>
          <hr
            style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: '1rem 0' }}
          />
          <p
            style={{
              fontSize: '0.75rem',
              color: 'var(--color-muted-light)',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '0.5rem',
            }}
          >
            Демо страницы
          </p>
          <Link href="/ssr" className={styles.navLink}>
            🔄 SSR
          </Link>
          <Link href="/ssg" className={styles.navLink}>
            ⚡ SSG
          </Link>
          <Link href="/isr" className={styles.navLink}>
            ⏱️ ISR
          </Link>
          <Link href="/streaming" className={styles.navLink}>
            🌊 Streaming
          </Link>
        </nav>
        <div style={{ marginTop: 'auto', paddingTop: '2rem' }}>
          <LogoutButton />
        </div>
      </aside>
      <main className={styles.main}>{children}</main>
    </div>
  )
}
