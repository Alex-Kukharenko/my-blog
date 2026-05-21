import LoginForm from '@/components/auth/LoginForm/LoginForm'
import GoogleLogin from '@/components/auth/GoogleLogin/GoogleLogin'
import styles from './Login.module.css'

export const metadata = { title: 'Вход' }

export default function LoginPage() {
  return (
    <main className={styles.container}>
      <h1 className={styles.heading}>Вход</h1>
      <LoginForm />
      <div className={styles.divider}>или</div>
      <GoogleLogin />
      <p className={styles.link}>
        Нет аккаунта? <a href="/auth/register">Зарегистрироваться</a>
      </p>
    </main>
  )
}
