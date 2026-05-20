import ClientPostsList from '@/components/ClientPostsList/ClientPostsList'
import styles from './ClientPage.module.css'

export const metadata = {
  title: 'Статьи (клиент)',
}

export default function ClientBlogPage() {
  return (
    <main className={styles.container}>
      <h1 className={styles.heading}>Статьи</h1>
      <p className={styles.subtitle}>
        Данные загружаются в браузере — увидишь "Загрузка..." перед появлением статей
      </p>
      <ClientPostsList />
    </main>
  )
}
