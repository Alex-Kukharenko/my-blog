import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPostsByCategory } from '@/lib/api'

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

  const posts = await getPostsByCategory(slug)

  if (posts.length === 0) notFound()

  return (
    <main>
      <header>
        <Link href="/blog/categories">← Все категории</Link>
        <h1>Категория: {slug}</h1>
        <p>{posts.length} статей</p>
      </header>

      <ul>
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`}>
              <h2>{post.title}</h2>
            </Link>
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString('ru-RU', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </time>
            <p>{post.excerpt}</p>
          </li>
        ))}
      </ul>
    </main>
  )
}
