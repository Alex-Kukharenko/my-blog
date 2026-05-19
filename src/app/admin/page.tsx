import Link from 'next/link'
import { getPosts } from '@/lib/api'
import styles from './AdminPage.module.css'
import RevalidateButton from '@/components/RevalidateButton/RevalidateButton'

export const metadata = {
  title: 'Все статьи',
}

export default async function AdminPage() {
  const posts = await getPosts()

  return (
    <div>
      <div className={styles.header}>
        <h1 className={styles.heading}>Все статьи</h1>
        <div className={styles.headerActions}>
          <RevalidateButton />
          <Link href="/admin/new" className={styles.button}>
            + Новая статья
          </Link>
        </div>
      </div>

      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.th}>Заголовок</th>
            <th className={styles.th}>Категория</th>
            <th className={styles.th}>Дата</th>
            <th className={styles.th}>Действия</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr key={post.id} className={styles.row}>
              <td className={styles.td}>{post.title}</td>
              <td className={styles.td}>{post.category}</td>
              <td className={styles.td}>{new Date(post.date).toLocaleDateString('ru-RU')}</td>
              <td className={styles.td}>
                <Link href={`/admin/edit/${post.id}`} className={styles.edit}>
                  Редактировать
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
