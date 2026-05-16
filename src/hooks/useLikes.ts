import { useLikesStore } from '@/store/likesStore'

export function useLikes(slug: string) {
  const addLike = useLikesStore((state) => state.addLike)
  const likes = useLikesStore((state) => state.getLikes(slug))

  return { likes, addLike }
}
