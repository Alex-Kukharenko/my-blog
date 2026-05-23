import { cache } from 'react'
import {
  getFirestorePosts,
  getFirestorePostBySlug,
  getFirestorePostsByUser,
} from '@/lib/firestore/posts'
import type { IPost } from '@/models/interfaces/post.interfaces'

export const getPosts = cache(async (): Promise<IPost[]> => {
  return getFirestorePosts()
})

export const getPost = cache(async (slug: string): Promise<IPost | null> => {
  return getFirestorePostBySlug(slug)
})

export const getPostsByCategory = cache(async (category: string): Promise<IPost[]> => {
  const posts = await getFirestorePosts()
  const decoded = decodeURIComponent(category)
  return posts.filter((p) => p.category === decoded)
})

export const getCategories = cache(async (): Promise<{ slug: string; count: number }[]> => {
  const posts = await getFirestorePosts()
  const map = new Map<string, number>()

  for (const post of posts) {
    map.set(post.category, (map.get(post.category) ?? 0) + 1)
  }

  return Array.from(map.entries())
    .map(([slug, count]) => ({ slug, count }))
    .sort((a, b) => a.slug.localeCompare(b.slug, 'ru'))
})

export const getPostsByUser = cache(async (userId: string): Promise<IPost[]> => {
  return getFirestorePostsByUser(userId)
})
