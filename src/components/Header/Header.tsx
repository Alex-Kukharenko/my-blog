import Link from 'next/link'
import styles from './Header.module.css'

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
        <Link href="/about" className={styles.navLink}>
          О нас
        </Link>
      </nav>
    </header>
  )
}
