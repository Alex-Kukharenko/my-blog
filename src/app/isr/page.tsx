export const revalidate = 60

export const metadata = { title: 'ISR страница' }

export default async function ISRPage() {
  const time = new Date().toLocaleTimeString('ru-RU')
  const date = new Date().toLocaleDateString('ru-RU')

  const res = await fetch('https://alexk.lightboxapi.ru/posts', {
    next: { revalidate: 60 },
  })
  const posts = await res.json()

  return (
    <main className="page-container">
      <h1 className="page-heading">ISR — Incremental Static Regeneration</h1>
      <p className="page-subtitle">Обновляется каждые 60 секунд</p>

      <div className="ssr-badge">
        <p>
          🕐 Время генерации: <strong>{time}</strong>
        </p>
        <p>
          📅 Дата: <strong>{date}</strong>
        </p>
        <p>⏱️ Страница обновляется каждые 60 секунд</p>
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
