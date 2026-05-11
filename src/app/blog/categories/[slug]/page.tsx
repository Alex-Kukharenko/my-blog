import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPostsByCategory } from '@/lib/api'
import styles from './Categorypage.module.css'
import { pluralize } from '@/lib/utils'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  return {
    title: `Категория: ${slug}`,
    description: `Все статьи в категории «${slug}»`,
  }
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params
  const decoded = decodeURIComponent(slug)
  const posts = await getPostsByCategory(slug)

  if (posts.length === 0) notFound()

  return (
    <main className={styles.container}>
      <Link href="/blog/categories" className={styles.back}>
        ← Все категории
      </Link>
      <h1 className={styles.heading}>Категория: {decoded}</h1>
      {posts.length} {pluralize(posts.length, 'статья', 'статьи', 'статей')}
      <ul className={styles.list}>
        {posts.map((post) => (
          <li key={post.slug} className={styles.card}>
            <Link href={`/blog/${post.slug}`} className={styles.link}>
              <h2 className={styles.cardTitle}>{post.title}</h2>
              <time className={styles.cardDate} dateTime={post.date}>
                {new Date(post.date).toLocaleDateString('ru-RU', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </time>
              <p className={styles.cardExcerpt}>{post.excerpt}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
