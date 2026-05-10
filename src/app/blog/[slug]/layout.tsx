import Link from 'next/link'
import styles from './BlogLayout.module.css'

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <section className={styles.section}>
      <p className={styles.breadcrumb}>
        <Link href="/">Главная</Link> → Блог
      </p>
      {children}
    </section>
  )
}
