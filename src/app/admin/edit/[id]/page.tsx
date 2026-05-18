'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import type { Post } from '@/lib/api'
import styles from './EditPost.module.css'

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'https://alexk.lightboxapi.ru/posts'

export default function EditPostPage() {
  const router = useRouter()
  const { id } = useParams<{ id: string }>()

  const [post, setPost] = useState<Post | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // загружаем пост по id в браузере
  useEffect(() => {
    async function fetchPost() {
      try {
        const res = await fetch(API_URL)
        if (!res.ok) throw new Error(`Ошибка: ${res.status}`)
        const posts: Post[] = await res.json()
        const found = posts.find((p) => p.id === Number(id))
        if (!found) throw new Error('Статья не найдена')
        setPost(found)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Неизвестная ошибка')
      } finally {
        setLoading(false)
      }
    }

    fetchPost()
  }, [id])

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    const updated = {
      id: Number(id),
      title: formData.get('title') as string,
      category: formData.get('category') as string,
      excerpt: formData.get('excerpt') as string,
      body: formData.get('body') as string,
    }

    console.log('Обновлённая статья:', updated)
    alert('Статья обновлена! (имитация)')
    router.push('/admin')
  }

  if (loading) return <p className={styles.state}>Загрузка...</p>
  if (error) return <p className={styles.error}>{error}</p>
  if (!post) return null

  return (
    <div>
      <h1 className={styles.heading}>Редактировать статью</h1>

      <form className={styles.form} onSubmit={handleSubmit}>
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
          <button type="button" className={styles.cancel} onClick={() => router.push('/admin')}>
            Отмена
          </button>
        </div>
      </form>
    </div>
  )
}
