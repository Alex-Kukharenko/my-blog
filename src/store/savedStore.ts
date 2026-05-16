import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type SavedStore = {
  savedSlugs: string[]
  toggleSaved: (slug: string) => void
  isSaved: (slug: string) => boolean
}

export const useSavedStore = create<SavedStore>()(
  persist(
    (set, get) => ({
      savedSlugs: [],

      toggleSaved: (slug) => {
        const current = get().savedSlugs
        const isAlready = current.includes(slug)

        set({
          savedSlugs: isAlready ? current.filter((s) => s !== slug) : [...current, slug],
        })
      },

      isSaved: (slug) => get().savedSlugs.includes(slug),
    }),
    { name: 'saved-posts', skipHydration: true },
  ),
)
