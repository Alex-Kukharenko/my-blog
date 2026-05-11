// lib/api.ts

export type Post = {
  id: number
  slug: string
  title: string
  body: string
  excerpt: string
  category: string
  date: string
  userId: number
}

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'https://alexk.lightboxapi.ru/posts'

async function fetchPosts(): Promise<Post[]> {
  const res = await fetch(API_URL, {
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error(`Ошибка загрузки: ${res.status}`)
  return res.json()
}

export async function getPosts(): Promise<Post[]> {
  return fetchPosts()
}

// Один пост по slug — фильтруем локально
export async function getPost(slug: string): Promise<Post | null> {
  const posts = await fetchPosts()
  return posts.find((p) => p.slug === slug) ?? null
}

// Посты категории — фильтруем локально
export async function getPostsByCategory(category: string): Promise<Post[]> {
  const posts = await fetchPosts()
  return posts.filter((p) => p.category === category)
}

// Уникальные категории с количеством постов
export async function getCategories(): Promise<{ slug: string; count: number }[]> {
  const posts = await fetchPosts()
  const map = new Map<string, number>()

  for (const post of posts) {
    map.set(post.category, (map.get(post.category) ?? 0) + 1)
  }

  return Array.from(map.entries())
    .map(([slug, count]) => ({ slug, count }))
    .sort((a, b) => a.slug.localeCompare(b.slug, 'ru'))
}
