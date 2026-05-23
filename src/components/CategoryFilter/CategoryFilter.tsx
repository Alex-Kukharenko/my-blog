'use client'

import { useState } from 'react'
import PostCard from '@/components/PostCard/PostCard'
import styles from './CategoryFilter.module.css'
import { IPost } from '@/models/interfaces/post.interfaces'

type Props = {
  posts: IPost[]
  categories: string[]
}

export default function CategoryFilter({ posts, categories }: Props) {
  const [active, setActive] = useState<string | null>(null)

  const filtered = active ? posts.filter((p) => p.category === active) : posts

  return (
    <div>
      <div className={styles.filters}>
        <button
          className={`${styles.chip} ${active === null ? styles.chipActive : ''}`}
          onClick={() => setActive(null)}
        >
          Все
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            className={`${styles.chip} ${active === cat ? styles.chipActive : ''}`}
            onClick={() => setActive(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <ul className={styles.list}>
        {filtered.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </ul>
    </div>
  )
}
