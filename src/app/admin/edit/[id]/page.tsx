import { notFound } from 'next/navigation'
import { getFirestorePost } from '@/lib/firestore/posts'
import { updatePost } from '@/app/actions/posts'
import styles from './EditPost.module.css'

type Props = {
  params: Promise<{ id: string }>
}

export const metadata = {
  title: 'Редактировать статью',
}

export default async function EditPostPage({ params }: Props) {
  const { id } = await params
  const post = await getFirestorePost(id)

  if (!post) notFound()

  return (
    <div>
      <h1 className={styles.heading}>Редактировать статью</h1>

      <form className={styles.form} action={updatePost}>
        {/* передаём id скрытым полем */}
        <input type="hidden" name="id" value={post.id} />

        <div className={styles.field}>
          <label className={styles.label}>Заголовок</label>
          <input className={styles.input} name="title" defaultValue={post.title} required />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Категория</label>
          <input className={styles.input} name="category" defaultValue={post.category} required />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Краткое описание</label>
          <input className={styles.input} name="excerpt" defaultValue={post.excerpt} required />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Текст статьи</label>
          <textarea
            className={styles.textarea}
            name="body"
            defaultValue={post.body}
            rows={10}
            required
          />
        </div>

        <div className={styles.actions}>
          <button type="submit" className={styles.button}>
            Сохранить изменения
          </button>
          <a href="/admin" className={styles.cancel}>
            Отмена
          </a>
        </div>
      </form>
    </div>
  )
}
