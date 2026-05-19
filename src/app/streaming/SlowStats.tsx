import { getPosts } from '@/lib/api'

async function getSlowStats() {
  await new Promise((resolve) => setTimeout(resolve, 4000))
  return getPosts()
}

export default async function SlowStats() {
  const posts = await getSlowStats()

  const categories = [...new Set(posts.map((p) => p.category))]

  return (
    <div>
      <h2 className="page-heading">📊 Статистика — загрузилась через 4 сек</h2>
      <div className="ssr-badge">
        <p>
          📝 Всего статей: <strong>{posts.length}</strong>
        </p>
        <p>
          🏷️ Категорий: <strong>{categories.length}</strong>
        </p>
        <p>
          📅 Последняя: <strong>{posts[0]?.title}</strong>
        </p>
      </div>
    </div>
  )
}
