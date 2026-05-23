import { deletePost } from '@/app/actions/posts'
import RevalidateButton from '@/components/RevalidateButton/RevalidateButton'
import { getUser } from '@/lib/auth/getUser'
import { getFirestorePostsByUser } from '@/lib/firestore/posts'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import styles from './AdminPage.module.css'

export const metadata = {
  title: 'Все статьи',
}

export default async function AdminPage() {
  const user = await getUser()

  if (!user) redirect('/auth/login')

  const posts = await getFirestorePostsByUser(user.uid)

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
      <p className={styles.welcome}>
        👋 Добро пожаловать, <strong>{user.displayName ?? user.email}</strong>
      </p>

      {posts.length === 0 && <p className={styles.empty}>Статей пока нет — создайте первую!</p>}

      {posts.length > 0 && (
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
                  <form style={{ display: 'inline' }} action={deletePost}>
                    <input type="hidden" name="id" value={post.id} />
                    <button type="submit" className={styles.delete}>
                      Удалить
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
