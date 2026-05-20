import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPostsByCategory } from '@/lib/api'
import PostCard from '@/components/PostCard/PostCard'
import styles from './CategoryPage.module.css'
import { pluralize } from '@/lib/utils'
import type { Metadata } from 'next'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const decoded = decodeURIComponent(slug)

  return {
    title: `Категория: ${decoded}`,
    description: `Все статьи в категории «${decoded}»`,
    openGraph: {
      title: `Категория: ${decoded}`,
      description: `Все статьи в категории «${decoded}»`,
      url: `/blog/categories/${slug}`,
    },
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
      <p className={styles.count}>
        {posts.length} {pluralize(posts.length, 'статья', 'статьи', 'статей')}
      </p>
      <ul className={styles.list}>
        {posts.map((post) => (
          <PostCard key={post.id} post={post} showDate />
        ))}
      </ul>
    </main>
  )
}
