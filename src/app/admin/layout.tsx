import type { PropsWithChildren } from 'react'
import Link from 'next/link'
import styles from './Admin.module.css'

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
        </nav>
      </aside>
      <main className={styles.main}>{children}</main>
    </div>
  )
}
