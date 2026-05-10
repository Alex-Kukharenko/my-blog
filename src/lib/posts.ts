export type Post = {
  id: number
  title: string
  body: string
  userId: number
}

export async function getPosts(): Promise<Post[]> {
  const url = process.env.NEXT_PUBLIC_API_URL ?? 'https://alexk.lightboxapi.ru/posts'
  const res = await fetch(url, {
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error(`Ошибка загрузки: ${res.status}`)
  return res.json()
}
