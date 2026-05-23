'use client'

type Props = {
  error: Error
  reset: () => void
}

export default function Error({ error, reset }: Props) {
  return (
    <div
      style={{
        maxWidth: '500px',
        margin: '4rem auto',
        padding: '2rem',
        textAlign: 'center',
      }}
    >
      <h2 style={{ fontFamily: 'var(--font-serif)', marginBottom: '0.5rem' }}>
        Что-то пошло не так
      </h2>
      <p style={{ color: 'var(--color-muted)', marginBottom: '2rem' }}>{error.message}</p>
      <button
        onClick={reset}
        style={{
          background: 'var(--foreground)',
          color: 'var(--background)',
          border: 'none',
          padding: '0.75rem 1.5rem',
          borderRadius: '2px',
          fontSize: '0.9rem',
          cursor: 'pointer',
        }}
      >
        Попробовать снова
      </button>
    </div>
  )
}
