export const dynamic = 'force-dynamic'

export const metadata = { title: 'SSR страница' }

export default async function SSRPage() {
  const time = new Date().toLocaleTimeString('ru-RU')
  const date = new Date().toLocaleDateString('ru-RU')

  const res = await fetch('https://alexk.lightboxapi.ru/posts', {
    cache: 'no-store',
  })
  const posts = await res.json()

  return (
    <main className="page-container">
      <h1 className="page-heading">SSR — Server Side Rendering</h1>
      <p className="page-subtitle">Генерируется при каждом запросе</p>

      <div className="ssr-badge">
        <p>
          🕐 Время генерации: <strong>{time}</strong>
        </p>
        <p>
          📅 Дата: <strong>{date}</strong>
        </p>
        <p>🔄 Обнови страницу — время изменится</p>
      </div>

      <h2 className="page-heading">Статьи ({posts.length})</h2>
      <ul className="card-list">
        {posts.slice(0, 3).map((post: { id: number; title: string }) => (
          <li key={post.id} className="card-item">
            {post.title}
          </li>
        ))}
      </ul>
    </main>
  )
}
