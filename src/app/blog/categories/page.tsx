import Link from 'next/link'
import { getCategories } from '@/lib/api'
import styles from './Categories.module.css'
import { pluralize } from '@/lib/utils'
import { getCategoryColor } from '@/lib/categories'

export const metadata = {
  title: 'Категории',
  description: 'Все категории блога',
}

export default async function CategoriesPage() {
  const categories = await getCategories()

  return (
    <main className={styles.container}>
      <h1 className={styles.heading}>Категории</h1>
      <p className={styles.count}>{categories.length} категории</p>

      <ul className={styles.list}>
        {categories.map(({ slug, count }) => (
          <li key={slug} className={styles.card}>
            <Link href={`/blog/categories/${slug}`} className={styles.link}>
              <span style={{ color: getCategoryColor(slug) }} className={styles.categoryName}>
                {slug}
              </span>
              <span className={styles.categoryCount}>
                {count} {pluralize(count, 'статья', 'статьи', 'статей')}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
