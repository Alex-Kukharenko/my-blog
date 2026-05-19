import { createPost } from '../actions'
import styles from './NewPost.module.css'

type Props = {
  searchParams: Promise<{ error?: string }>
}

const errorMessages: Record<string, string> = {
  empty: 'Все поля обязательны',
  short: 'Заголовок слишком короткий',
}

export default async function NewPostPage({ searchParams }: Props) {
  const { error } = await searchParams
  const errorMessage = error ? errorMessages[error] : null

  return (
    <div>
      <h1 className={styles.heading}>Новая статья</h1>

      {errorMessage && <p className={styles.error}>{errorMessage}</p>}

      <form className={styles.form} action={createPost}>
        <div className={styles.field}>
          <label className={styles.label}>Заголовок</label>
          <input className={styles.input} name="title" placeholder="Введите заголовок" required />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Категория</label>
          <input
            className={styles.input}
            name="category"
            placeholder="технологии, путешествия..."
            required
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Краткое описание</label>
          <input
            className={styles.input}
            name="excerpt"
            placeholder="Пару предложений о статье"
            required
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Текст статьи</label>
          <textarea
            className={styles.textarea}
            name="body"
            placeholder="Полный текст статьи..."
            rows={10}
            required
          />
        </div>

        <div className={styles.actions}>
          <button type="submit" className={styles.button}>
            Создать статью
          </button>
          <a href="/admin" className={styles.cancel}>
            Отмена
          </a>
        </div>
      </form>
    </div>
  )
}
