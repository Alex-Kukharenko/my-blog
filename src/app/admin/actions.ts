'use server'

import { revalidatePath, revalidateTag } from 'next/cache'
import { redirect } from 'next/navigation'

// ручной сброс кэша страницы блога
export async function revalidateBlog() {
  revalidatePath('/blog')
  return { success: true }
}

// ручной сброс кэша по тегу
export async function revalidateByTag(tag: string) {
  revalidateTag(tag)
  return { success: true }
}

// создание статьи
export async function createPost(formData: FormData) {
  const title = formData.get('title') as string
  const category = formData.get('category') as string
  const excerpt = formData.get('excerpt') as string
  const body = formData.get('body') as string

  if (!title || !category || !excerpt || !body) {
    redirect('/admin/new?error=empty')
  }

  if (title.length < 3) {
    redirect('/admin/new?error=short')
  }

  await new Promise((resolve) => setTimeout(resolve, 500))
  console.log('📝 Новая статья:', { title, category, excerpt, body })

  await revalidateByTag('posts')
  await revalidateBlog()
  revalidatePath('/admin')

  redirect('/admin')
}
