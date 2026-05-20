'use client'

import { useEffect } from 'react'
import { useLikesStore } from '@/store/likesStore'
import { useSavedStore } from '@/store/savedStore'

export default function StoreHydration() {
  useEffect(() => {
    useLikesStore.persist.rehydrate()
    useSavedStore.persist.rehydrate()
  }, [])

  return null
}
