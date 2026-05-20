import { Suspense } from 'react'
import SlowPosts from './SlowPosts'
import SlowStats from './SlowStats'

export const dynamic = 'force-dynamic'

export const metadata = { title: 'Streaming demo' }

export default function StreamingPage() {
  return (
    <main className="page-container">
      <h1 className="page-heading">Streaming с Suspense</h1>
      <p className="page-subtitle">Быстрый контент показывается сразу — медленный догружается</p>

      <div className="ssr-badge" style={{ marginBottom: '2rem' }}>
        <p>⚡ Этот блок показался сразу</p>
        <p>🕐 Время: {new Date().toLocaleTimeString('ru-RU')}</p>
      </div>

      <Suspense fallback={<PostsSkeleton />}>
        <SlowPosts />
      </Suspense>

      <Suspense fallback={<StatsSkeleton />}>
        <SlowStats />
      </Suspense>
    </main>
  )
}

function PostsSkeleton() {
  return (
    <div className="ssr-badge">
      <p>⏳ Загружаем статьи...</p>
    </div>
  )
}

function StatsSkeleton() {
  return (
    <div className="ssr-badge">
      <p>⏳ Загружаем статистику...</p>
    </div>
  )
}
