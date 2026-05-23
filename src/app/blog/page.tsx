import styles from './Home.module.css'
import type { Metadata } from 'next'
import SavedPanel from '@/components/SavedPanel/SavedPanel'
import CategoryFilter from '@/components/CategoryFilter/CategoryFilter'
import { getPosts, getCategories } from '@/lib/api'

export const metadata: Metadata = {
  title: 'Все статьи',
  description: 'Все статьи блога о технологиях, саморазвитии и путешествиях',
  openGraph: {
    title: 'Все статьи',
    description: 'Все статьи блога',
    url: '/blog',
  },
}

export default async function HomePage() {
  const [posts, categoriesData] = await Promise.all([getPosts(), getCategories()])

  const categories = categoriesData.map((c) => c.slug)

  return (
    <main className={styles.container}>
      <h1 className={styles.heading}>Блог</h1>
      <p className={styles.count}>{posts.length} статей</p>
      <SavedPanel posts={posts} />
      <CategoryFilter posts={posts} categories={categories} />
    </main>
  )
}
