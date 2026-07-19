import type { PropsWithChildren } from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  metadataBase: new URL('https://alexk.lightboxapi.ru'),
  title: {
    default: 'Мой блог',
    template: '%s | Мой блог',
  },
  description: 'Блог о технологиях, саморазвитии и путешествиях',
  openGraph: {
    siteName: 'Мой блог',
    locale: 'ru_RU',
    type: 'website',
  },
}
export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}
