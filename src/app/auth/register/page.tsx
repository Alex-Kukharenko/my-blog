import RegisterForm from '@/components/auth/RegisterForm/RegisterForm'
import styles from './Register.module.css'

export const metadata = {
  title: 'Регистрация',
}

export default function RegisterPage() {
  return (
    <main className={styles.container}>
      <h1 className={styles.heading}>Регистрация</h1>
      <RegisterForm />
      <p className={styles.link}>
        Уже есть аккаунт? <a href="/auth/login">Войти</a>
      </p>
    </main>
  )
}
