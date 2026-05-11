import Link from 'next/link'
import styles from './Home.module.css'
import { getPosts } from '@/lib/api'

export default async function HomePage() {
  const posts = await getPosts()

  return (
    <main className={styles.container}>
      <h1 className={styles.heading}>Блог</h1>
      <p className={styles.count}>{posts.length} статей</p>

      <ul className={styles.list}>
        {posts.map((post) => (
          <li key={post.id} className={styles.card}>
            <Link href={`/blog/${post.slug}`} className={styles.link}>
              <h2 className={styles.cardTitle}>{post.title}</h2>
              <p className={styles.cardExcerpt}>{post.excerpt ?? post.body.slice(0, 100)}...</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}

