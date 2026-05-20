import { getPosts } from '@/lib/api'

async function getSlowPosts() {
  await new Promise((resolve) => setTimeout(resolve, 2000))
  return getPosts()
}

export default async function SlowPosts() {
  const posts = await getSlowPosts()

  return (
    <div style={{ marginBottom: '2rem' }}>
      <h2 className="page-heading">📝 Статьи — загрузились через 2 сек</h2>
      <ul className="card-list">
        {posts.slice(0, 3).map((post) => (
          <li key={post.id} className="card-item">
            {post.title}
          </li>
        ))}
      </ul>
    </div>
  )
}
