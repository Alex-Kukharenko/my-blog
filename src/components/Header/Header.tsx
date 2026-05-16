import Link from 'next/link'
import styles from './Header.module.css'
import ThemeToggle from '../ThemeToggle/ThemeToggle'

export default function Header() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.logo}>
          Мой блог
        </Link>
        <Link href="/blog/categories" className={styles.navLink}>
          Категории
        </Link>
        <Link href="/blog/client" className={styles.navLink}>
          Клиентская загрузка
        </Link>
        <Link href="/about" className={styles.navLink}>
          О нас
        </Link>
        <ThemeToggle />
      </nav>
    </header>
  )
}
