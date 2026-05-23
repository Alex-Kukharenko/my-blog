import Link from 'next/link'
import styles from './PostCard.module.css'
import { IPost } from '@/models/interfaces/post.interfaces'

type Props = {
  post: IPost
  showDate?: boolean
}

export default function PostCard({ post, showDate = false }: Props) {
  const excerpt = post.excerpt ?? post.body.slice(0, 100)

  return (
    <li className={styles.card}>
      <Link href={`/blog/${post.slug}`} className={styles.link}>
        <h2 className={styles.title}>{post.title}</h2>
        {showDate && (
          <time className={styles.date} dateTime={post.date}>
            {new Date(post.date).toLocaleDateString('ru-RU', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </time>
        )}
        <p className={styles.excerpt}>{excerpt}...</p>
      </Link>
    </li>
  )
}
