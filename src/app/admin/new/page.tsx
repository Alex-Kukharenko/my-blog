'use client'

import { useRouter } from 'next/navigation'
import styles from './NewPost.module.css'

export default function NewPostPage() {
  const router = useRouter()

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    // читаем все поля формы одним махом
    const formData = new FormData(e.currentTarget)

    const post = {
      title: formData.get('title') as string,
      category: formData.get('category') as string,
      excerpt: formData.get('excerpt') as string,
      body: formData.get('body') as string,
    }

    console.log('Новая статья:', post)
    alert('Статья создана! (имитация)')
    router.push('/admin')
  }

  return (
    <div>
      <h1 className={styles.heading}>Новая статья</h1>

      <form className={styles.form} onSubmit={handleSubmit}>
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
          <button type="button" className={styles.cancel} onClick={() => router.push('/admin')}>
            Отмена
          </button>
        </div>
      </form>
    </div>
  )
}
