//src/lib/firestore/posts.ts
import { adminDb } from '@/lib/firebase/server'
import type { IPost, ICreatePost } from '@/models/interfaces/post.interfaces'

const COLLECTION = 'posts'

export async function getFirestorePosts(): Promise<IPost[]> {
  const snapshot = await adminDb.collection(COLLECTION).orderBy('createdAt', 'desc').get()

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as IPost[]
}

export async function getFirestorePostsByUser(userId: string): Promise<IPost[]> {
  const snapshot = await adminDb
    .collection(COLLECTION)
    .where('userId', '==', userId)
    .orderBy('createdAt', 'desc')
    .get()

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as IPost[]
}

export async function getFirestorePost(id: string): Promise<IPost | null> {
  const doc = await adminDb.collection(COLLECTION).doc(id).get()

  if (!doc.exists) return null

  return { id: doc.id, ...doc.data() } as IPost
}

export async function getFirestorePostBySlug(slug: string): Promise<IPost | null> {
  const snapshot = await adminDb.collection(COLLECTION).where('slug', '==', slug).limit(1).get()

  if (snapshot.empty) return null

  const doc = snapshot.docs[0]
  return { id: doc.id, ...doc.data() } as IPost
}

export async function createFirestorePost(
  data: ICreatePost,
  userId: string,
  authorName: string,
): Promise<IPost> {
  const translitMap: Record<string, string> = {
    а: 'a',
    б: 'b',
    в: 'v',
    г: 'g',
    д: 'd',
    е: 'e',
    ё: 'yo',
    ж: 'zh',
    з: 'z',
    и: 'i',
    й: 'y',
    к: 'k',
    л: 'l',
    м: 'm',
    н: 'n',
    о: 'o',
    п: 'p',
    р: 'r',
    с: 's',
    т: 't',
    у: 'u',
    ф: 'f',
    х: 'h',
    ц: 'ts',
    ч: 'ch',
    ш: 'sh',
    щ: 'sch',
    ъ: '',
    ы: 'y',
    ь: '',
    э: 'e',
    ю: 'yu',
    я: 'ya',
  }

  const slug = data.title
    .toLowerCase()
    .split('')
    .map((char) => translitMap[char] ?? char)
    .join('')
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')

  const post: Omit<IPost, 'id'> = {
    ...data,
    slug,
    userId,
    authorName,
    date: new Date().toISOString(),
    createdAt: Date.now(),
    updatedAt: Date.now(),
  }

  const ref = await adminDb.collection(COLLECTION).add(post)

  return { id: ref.id, ...post }
}

export async function updateFirestorePost(id: string, data: Partial<ICreatePost>): Promise<void> {
  await adminDb
    .collection(COLLECTION)
    .doc(id)
    .update({
      ...data,
      updatedAt: Date.now(),
    })
}

export async function deleteFirestorePost(id: string): Promise<void> {
  await adminDb.collection(COLLECTION).doc(id).delete()
}
