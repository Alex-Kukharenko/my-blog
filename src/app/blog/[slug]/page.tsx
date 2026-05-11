import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPosts, getPost } from '@/lib/api'
import styles from './BlogPost.module.css'

export async function generateStaticParams() {
  const posts = await getPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return { title: 'Статья не найдена' }

  return {
    title: post.title,
    description: post.excerpt,
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  console.log(slug)
  const post = await getPost(slug)
  console.log(post)
  if (!post) notFound()

  return (
    <main className={styles.container}>
      <Link href="/blog" className={styles.back}>
        ← Все статьи
      </Link>

      <article className={styles.article}>
        <Link href={`/blog/categories/${post.category}`} className={styles.category}>
          {post.category}
        </Link>

        <h1 className={styles.title}>{post.title}</h1>
        <p className={styles.meta}>
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString('ru-RU', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </time>
        </p>

        <p className={styles.body}>{post.body}</p>
      </article>
    </main>
  )
}
