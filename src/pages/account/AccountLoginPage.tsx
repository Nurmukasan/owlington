import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ApiError, login } from '../../account/api'
import { AuthLayout } from '../auth/AuthLayout'

export default function AccountLoginPage() {
  const navigate = useNavigate()
  const state = useLocation().state as {
    notice?: string
    email?: string
  } | null
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setError('')
    setBusy(true)
    try {
      await login(String(form.get('email') ?? ''), String(form.get('password') ?? ''))
      navigate('/account', { replace: true })
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Something went wrong. Please try again.')
      setBusy(false)
    }
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle={
        <>
          New to Owlington? <Link to="/register">Create an account</Link>
        </>
      }
      aside={{
        heading: 'The owl kept your branch warm.',
        text: 'Log in to pick up where you left off — the stars are already out.',
      }}
    >
      <form className="auth-form" onSubmit={onSubmit}>
        {state?.notice && !error && (
          <p className="auth-form__notice" role="status">
            {state.notice}
          </p>
        )}
        <label className="field">
          <span>Email</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            defaultValue={state?.email}
            required
          />
        </label>
        <label className="field">
          <span>Password</span>
          <input name="password" type="password" autoComplete="current-password" required />
        </label>

        {error && (
          <p className="auth-form__error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="btn btn--ink notched auth-form__submit" disabled={busy}>
          {busy ? 'Opening the forest…' : 'Log in'}
        </button>
      </form>
    </AuthLayout>
  )
}
