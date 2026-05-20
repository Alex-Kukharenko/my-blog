'use client'

import { useState, useEffect } from 'react'
import type { Post } from '@/lib/api'

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'https://alexk.lightboxapi.ru/posts'

type State = {
  posts: Post[]
  loading: boolean
  error: string | null
}

export function usePosts() {
  const [state, setState] = useState<State>({
    posts: [],
    loading: true,
    error: null,
  })

  useEffect(() => {
    async function fetchPosts() {
      try {
        const res = await fetch(API_URL)
        if (!res.ok) throw new Error(`Ошибка: ${res.status}`)
        const data: Post[] = await res.json()
        setState({ posts: data, loading: false, error: null })
      } catch (err) {
        setState({
          posts: [],
          loading: false,
          error: err instanceof Error ? err.message : 'Неизвестная ошибка',
        })
      }
    }

    fetchPosts()
  }, [])

  return state
}
