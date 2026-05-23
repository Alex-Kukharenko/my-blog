import { getPosts } from '@/lib/api'
import styles from './BlogLayout.module.css'
import Link from 'next/link'
import { getCategoryColor } from '@/lib/categories'

export default async function Sidebar() {
  const posts = await getPosts()
  const recommended = posts.slice(0, 4)

  return (
    <aside className={styles.sidebar}>
      <p className={styles.label}>Читайте также</p>
      <ul className={styles.list}>
        {recommended.map((post) => (
          <li key={post.slug} className={styles.item}>
            <Link href={`/blog/${post.slug}`} className={styles.link}>
              <span style={{ color: getCategoryColor(post.category) }} className={styles.category}>
                {post.category}
              </span>
              <span className={styles.title}>{post.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  )
}
