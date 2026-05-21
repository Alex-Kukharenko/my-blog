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

export async function getFirestorePost(id: string): Promise<IPost | null> {
  const doc = await adminDb.collection(COLLECTION).doc(id).get()

  if (!doc.exists) return null

  return { id: doc.id, ...doc.data() } as IPost
}

export async function createFirestorePost(data: ICreatePost, userId: string): Promise<IPost> {
  const slug = data.title
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-zа-я0-9-]/g, '')

  const post: Omit<IPost, 'id'> = {
    ...data,
    slug,
    userId,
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
