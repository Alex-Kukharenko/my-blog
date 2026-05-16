import type { Metadata } from 'next'
import Header from '@/components/Header/Header'
import './globals.css'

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
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}
