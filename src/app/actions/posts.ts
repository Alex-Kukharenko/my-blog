'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import {
  createFirestorePost,
  updateFirestorePost,
  deleteFirestorePost,
} from '@/lib/firestore/posts'
import { getUser } from '@/lib/auth/getUser'
import type { ICreatePost } from '@/models/interfaces/post.interfaces'

export async function createPost(formData: FormData) {
  const user = await getUser()

  if (!user) redirect('/auth/login')

  const data: ICreatePost = {
    title: formData.get('title') as string,
    body: formData.get('body') as string,
    excerpt: formData.get('excerpt') as string,
    category: formData.get('category') as string,
  }

  if (!data.title || !data.body || !data.excerpt || !data.category) {
    redirect('/admin/new?error=empty')
  }

  if (data.title.length < 3) {
    redirect('/admin/new?error=short')
  }

  await createFirestorePost(data, user.uid, user.displayName ?? 'Anonymous')

  revalidatePath('/admin')
  revalidatePath('/blog')
  redirect('/admin')
}

export async function updatePost(formData: FormData) {
  const user = await getUser()

  if (!user) redirect('/auth/login')

  const id = formData.get('id') as string
  const data: Partial<ICreatePost> = {
    title: formData.get('title') as string,
    body: formData.get('body') as string,
    excerpt: formData.get('excerpt') as string,
    category: formData.get('category') as string,
  }

  if (!id) redirect('/admin?error=noid')

  await updateFirestorePost(id, data)

  revalidatePath('/admin')
  revalidatePath('/blog')
  redirect('/admin')
}

export async function deletePost(formData: FormData) {
  const user = await getUser()

  if (!user) redirect('/auth/login')

  const id = formData.get('id') as string

  if (!id) redirect('/admin?error=noid')

  await deleteFirestorePost(id)

  revalidatePath('/admin')
  revalidatePath('/blog')
  redirect('/admin')
}
