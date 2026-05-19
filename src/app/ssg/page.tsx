export const dynamic = 'force-static'

export const metadata = { title: 'SSG страница' }

export default async function SSGPage() {
  const time = new Date().toLocaleTimeString('ru-RU')
  const date = new Date().toLocaleDateString('ru-RU')

  const res = await fetch('https://alexk.lightboxapi.ru/posts', {
    cache: 'force-cache',
  })
  const posts = await res.json()

  return (
    <main className="page-container">
      <h1 className="page-heading">SSG — Static Site Generation</h1>
      <p className="page-subtitle">Генерируется один раз при сборке</p>

      <div className="ssr-badge">
        <p>
          🕐 Время сборки: <strong>{time}</strong>
        </p>
        <p>
          📅 Дата: <strong>{date}</strong>
        </p>
        <p>⚡ Обнови страницу — время НЕ изменится</p>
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
