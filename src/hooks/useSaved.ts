import { useSavedStore } from '@/store/savedStore'

export function useSaved(slug: string) {
  const toggleSaved = useSavedStore((state) => state.toggleSaved)
  const isSaved = useSavedStore((state) => state.isSaved(slug))
  const savedSlugs = useSavedStore((state) => state.savedSlugs)

  return { isSaved, toggleSaved, savedSlugs }
}
