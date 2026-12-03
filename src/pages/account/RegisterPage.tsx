import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ApiError, register } from '../../account/api'
import { AuthLayout } from '../auth/AuthLayout'

export default function RegisterPage() {
  const navigate = useNavigate()
  const notice = (useLocation().state as { notice?: string } | null)?.notice
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const password = String(form.get('password') ?? '')
    if (password !== String(form.get('confirm') ?? '')) {
      setError('The passwords do not match.')
      return
    }
    setError('')
    setBusy(true)
    try {
      const { message } = await register(String(form.get('username') ?? ''), String(form.get('email') ?? ''), password)
      navigate('/login', {
        replace: true,
        state: { notice: message, email: String(form.get('email') ?? '') },
      })
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Something went wrong. Please try again.')
      setBusy(false)
    }
  }

  return (
    <AuthLayout
      title="Join the forest"
      subtitle={
        <>
          Already have an account? <Link to="/login">Log in</Link>
        </>
      }
      aside={{
        heading: 'A branch with your name on it.',
        text: 'Create an account and the owl will remember you, even after the night is over.',
      }}
    >
      <form className="auth-form" onSubmit={onSubmit}>
        {notice && !error && (
          <p className="auth-form__notice" role="status">
            {notice}
          </p>
        )}
        <label className="field">
          <span>Username</span>
          <input name="username" autoComplete="nickname" minLength={2} maxLength={40} required />
        </label>
        <label className="field">
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
        </label>
        <label className="field">
          <span>Password</span>
          <input name="password" type="password" autoComplete="new-password" minLength={8} required />
        </label>
        <label className="field">
          <span>Repeat password</span>
          <input name="confirm" type="password" autoComplete="new-password" minLength={8} required />
        </label>

        {error && (
          <p className="auth-form__error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="btn btn--ink notched auth-form__submit" disabled={busy}>
          {busy ? 'Building your nest…' : 'Create account'}
        </button>
      </form>
    </AuthLayout>
  )
}
