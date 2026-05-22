export interface IPost {
  id?: string
  title: string
  body: string
  excerpt: string
  category: string
  date: string
  userId: string
  authorName: string
  slug: string
  createdAt?: number
  updatedAt?: number
}

export interface ICreatePost {
  title: string
  body: string
  excerpt: string
  category: string
}
