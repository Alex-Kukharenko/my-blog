import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type LikesStore = {
  likes: Record<string, number> // { 'slug-статьи': 3 }
  addLike: (slug: string) => void
  getLikes: (slug: string) => number
}

export const useLikesStore = create<LikesStore>()(
  persist(
    (set, get) => ({
      likes: {},

      addLike: (slug) => {
        const current = get().likes
        set({
          likes: {
            ...current,
            [slug]: (current[slug] ?? 0) + 1,
          },
        })
      },

      getLikes: (slug) => get().likes[slug] ?? 0,
    }),
    { name: 'post-likes', skipHydration: true },
  ),
)
