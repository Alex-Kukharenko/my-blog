import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPosts } from '@/lib/posts'
import styles from './BlogPost.module.css'

export async function generateStaticParams() {
  const posts = await getPosts()
  return posts.map((post) => ({ slug: String(post.id) }))
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  const posts = await getPosts()
  const post = posts.find((p) => p.id === Number(slug))

  if (!post) notFound()

  return (
    <main className={styles.container}>
      <Link href="/" className={styles.back}>
        ← Все статьи
      </Link>
      <article className={styles.article}>
        <h1 className={styles.title}>{post.title}</h1>
        <p className={styles.meta}>Автор #{post.userId}</p>
        <p className={styles.body}>{post.body}</p>
      </article>
    </main>
  )
}
