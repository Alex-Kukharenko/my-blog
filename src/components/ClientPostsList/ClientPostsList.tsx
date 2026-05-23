'use client'

import { usePosts } from '@/hooks/usePosts'
import PostCard from '@/components/PostCard/PostCard'
import styles from './ClientPostsList.module.css'

export default function ClientPostsList() {
  const { posts, loading, error } = usePosts()

  if (loading) {
    return (
      <div className={styles.state}>
        <p className={styles.loading}>Загрузка статей...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className={styles.state}>
        <p className={styles.error}>{error}</p>
      </div>
    )
  }

  return (
    <ul className={styles.list}>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </ul>
  )
}
