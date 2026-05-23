'use client'

import Link from 'next/link'
import { useSavedStore } from '@/store/savedStore'
import styles from './SavedPanel.module.css'
import { IPost } from '@/models/interfaces/post.interfaces'

type Props = {
  posts: IPost[]
}

export default function SavedPanel({ posts }: Props) {
  const { savedSlugs } = useSavedStore()

  const savedPosts = posts.filter((p) => savedSlugs.includes(p.slug))

  if (savedPosts.length === 0) return null

  return (
    <section className={styles.panel}>
      <h2 className={styles.heading}>Сохранённые статьи</h2>
      <ul className={styles.list}>
        {savedPosts.map((post) => (
          <li key={post.slug} className={styles.item}>
            <Link href={`/blog/${post.slug}`} className={styles.link}>
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
