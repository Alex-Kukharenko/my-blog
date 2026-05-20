import Header from '@/components/Header/Header'
import type { PropsWithChildren } from 'react'

export default function AboutLayout({ children }: PropsWithChildren) {
  return (
    <>
      <Header />
      <main>{children}</main>
    </>
  )
}
