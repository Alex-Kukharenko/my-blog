import Link from 'next/link'
import { getPosts } from '@/lib/api'
import styles from './Categories.module.css'

export const metadata = {
  title: 'Категории',
  description: 'Все категории блога',
}

async function getCategories() {
  const posts = await getPosts()
  const map = new Map<string, number>()

  for (const post of posts) {
    map.set(post.category, (map.get(post.category) ?? 0) + 1)
  }

  return Array.from(map.entries())
    .map(([slug, count]) => ({ slug, count }))
    .sort((a, b) => a.slug.localeCompare(b.slug, 'ru'))
}

export default async function CategoriesPage() {
  const categories = await getCategories()
  console.log('Категории', categories)
  return (
    <main className={styles.container}>
      <h1 className={styles.heading}>Категории</h1>
      <p className={styles.count}>{categories.length} категории</p>

      <ul className={styles.list}>
        {categories.map(({ slug, count }) => (
          <li key={slug} className={styles.card}>
            <Link href={`/blog/categories/${slug}`} className={styles.link}>
              <span className={styles.categoryName}>{slug}</span>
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

function pluralize(n: number, one: string, few: string, many: string) {
  const mod10 = n % 10
  const mod100 = n % 100
  if (mod100 >= 11 && mod100 <= 14) return many
  if (mod10 === 1) return one
  if (mod10 >= 2 && mod10 <= 4) return few
  return many
}
