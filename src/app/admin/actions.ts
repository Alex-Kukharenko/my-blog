'use server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
type ActionResult = {
  success: boolean
  error?: string
}

export async function createPost(formData: FormData): Promise<ActionResult> {
  const title = formData.get('title') as string
  const category = formData.get('category') as string
  const excerpt = formData.get('excerpt') as string
  const body = formData.get('body') as string

  if (!title || !category || !excerpt || !body) {
    return { success: false, error: 'Все поля обязательны' }
  }

  if (title.length < 3) {
    return { success: false, error: 'Заголовок слишком короткий' }
  }
  await new Promise((resolve) => setTimeout(resolve, 500))
  console.log('📝 Новая статья:', { title, category, excerpt, body })
  revalidatePath('/blog')
  revalidatePath('/admin')

  redirect('/admin')
}
