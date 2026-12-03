import { useEffect, useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { type Account, ApiError, deleteAccount, formatJoined, logout, profile, updateUsername } from '../../account/api'
import { AuthLayout } from '../auth/AuthLayout'

const errorText = (err: unknown) => (err instanceof ApiError ? err.message : 'Something went wrong. Please try again.')

/** Личный кабинет: data from SQLite, only for the signed-in account. */
export default function AccountPage() {
  const navigate = useNavigate()
  const [account, setAccount] = useState<Account | null | undefined>(undefined)
  const [loadError, setLoadError] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    profile()
      .then(setAccount)
      .catch((err) => setLoadError(errorText(err)))
  }, [])

  if (account === null) return <Navigate to="/login" replace />

  const onSave = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const username = String(new FormData(e.currentTarget).get('username') ?? '').trim()
    setError('')
    setNotice('')
    if (username.length < 2 || username.length > 40) {
      setError('The username must be 2–40 characters.')
      return
    }
    setBusy(true)
    try {
      const { user, message } = await updateUsername(username)
      setAccount(user)
      setNotice(message)
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) return setAccount(null)
      setError(errorText(err))
    } finally {
      setBusy(false)
    }
  }

  const onLogout = async () => {
    setBusy(true)
    await logout().catch(() => undefined)
    navigate('/login', { replace: true })
  }

  const onDelete = async () => {
    if (!window.confirm('Delete your account for good? This cannot be undone.')) return
    setBusy(true)
    setError('')
    try {
      const { message } = await deleteAccount()
      navigate('/register', { replace: true, state: { notice: message } })
    } catch (err) {
      setError(errorText(err))
      setBusy(false)
    }
  }

  return (
    <AuthLayout
      title={account ? `Hoot, ${account.username}!` : 'Your account'}
      subtitle={
        <>
          Your personal nest. Ready to study? <Link to="/student">Go to the forest</Link>
        </>
      }
      aside={{
        heading: 'Your nest, safe in the oak.',
        text: 'Everything here is kept on the server, so it is still here tomorrow night.',
      }}
    >
      {loadError && (
        <p className="auth-form__error" role="alert">
          {loadError}
        </p>
      )}
      {account === undefined && !loadError && <p>Loading your account…</p>}

      {account && (
        <>
          <dl className="account-facts">
            <dt>Username</dt>
            <dd>{account.username}</dd>
            <dt>Email</dt>
            <dd>{account.email}</dd>
            <dt>Joined</dt>
            <dd>{formatJoined(account.createdAt)}</dd>
          </dl>

          <form className="auth-form" onSubmit={onSave}>
            <label className="field">
              <span>Change username</span>
              <input
                key={account.username}
                name="username"
                defaultValue={account.username}
                minLength={2}
                maxLength={40}
                required
              />
            </label>

            {notice && (
              <p className="auth-form__notice" role="status">
                {notice}
              </p>
            )}
            {error && (
              <p className="auth-form__error" role="alert">
                {error}
              </p>
            )}

            <div className="account-actions">
              <button type="submit" className="btn btn--ink notched" disabled={busy}>
                Save changes
              </button>
              <button type="button" className="btn btn--amber notched" onClick={onLogout} disabled={busy}>
                Log out
              </button>
            </div>
          </form>

          <section className="account-danger">
            <h2>Delete account</h2>
            <p>Your account is removed from the database and you are logged out.</p>
            <button type="button" className="btn btn--danger notched" onClick={onDelete} disabled={busy}>
              Delete account
            </button>
          </section>
        </>
      )}
    </AuthLayout>
  )
}
