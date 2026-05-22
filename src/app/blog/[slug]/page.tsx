import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getFirestorePosts, getFirestorePostBySlug } from '@/lib/firestore/posts'
import styles from './BlogPost.module.css'
import type { Metadata } from 'next'
import LikeButton from '@/components/LikeButton/LikeButton'
import SaveButton from '@/components/SaveButton/SaveButton'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const posts = await getFirestorePosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getFirestorePostBySlug(slug)

  if (!post) return { title: 'Статья не найдена' }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      type: 'article',
      publishedTime: post.date,
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = await getFirestorePostBySlug(slug)
  if (!post) notFound()

  return (
    <main className={styles.container}>
      <Link href="/blog" className={styles.back}>
        ← Все статьи
      </Link>

      <article className={styles.article}>
        <Link
          href={`/blog/categories/${encodeURIComponent(post.category)}`}
          className={styles.category}
        >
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

          <span className={styles.author}>✍️ {post.authorName ?? 'Anonymous'}</span>
        </p>

        <p className={styles.body}>{post.body}</p>

        <div className={styles.actions}>
          <LikeButton slug={post.slug} />
          <SaveButton slug={post.slug} />
        </div>
      </article>
    </main>
  )
}
