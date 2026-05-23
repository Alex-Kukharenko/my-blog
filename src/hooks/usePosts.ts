'use client'

import { useState, useEffect } from 'react'
import type { IPost } from '@/models/interfaces/post.interfaces'

type State = {
  posts: IPost[]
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
        const res = await fetch('/api/posts')
        if (!res.ok) throw new Error(`Ошибка: ${res.status}`)
        const data: IPost[] = await res.json()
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
