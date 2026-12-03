/**
 * Accounts stored on the Express + SQLite server (server/index.js).
 * The session lives in an httpOnly cookie; the browser never sees a password hash.
 */

export interface Account {
  id: number
  username: string
  email: string
  /** SQLite CURRENT_TIMESTAMP, UTC: "YYYY-MM-DD HH:MM:SS". */
  createdAt: string
}

export class ApiError extends Error {
  readonly status: number
  constructor(message: string, status: number) {
    super(message)
    this.status = status
  }
}

async function request<T>(path: string, init: { method?: string; body?: unknown } = {}): Promise<T> {
  let res: Response
  try {
    res = await fetch(`/api${path}`, {
      method: init.method ?? (init.body === undefined ? 'GET' : 'POST'),
      credentials: 'same-origin',
      headers: init.body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: init.body === undefined ? undefined : JSON.stringify(init.body),
    })
  } catch {
    throw new ApiError('The server is not reachable. Is it running (npm run server)?', 0)
  }
  const data = (await res.json().catch(() => null)) as ({ error?: string } & T) | null
  if (!res.ok || !data) {
    throw new ApiError(data?.error ?? 'The server is not reachable. Is it running (npm run server)?', res.status)
  }
  return data
}

export const register = (username: string, email: string, password: string) =>
  request<{ message: string }>('/register', {
    body: { username, email, password },
  })

export const login = (email: string, password: string) =>
  request<{ user: Account }>('/login', { body: { email, password } }).then((d) => d.user)

export const logout = () => request<{ message: string }>('/logout', { body: {} })

/** The signed-in account, or null when nobody is logged in. */
export async function profile(): Promise<Account | null> {
  try {
    return (await request<{ user: Account }>('/profile')).user
  } catch (err) {
    if (err instanceof ApiError && err.status === 401) return null
    throw err
  }
}

export const updateUsername = (username: string) =>
  request<{ user: Account; message: string }>('/profile/update', {
    body: { username },
  })

export const deleteAccount = () => request<{ message: string }>('/profile', { method: 'DELETE' })

/** "2026-12-03 13:05:00" (UTC) → "3 December 2026". */
export function formatJoined(createdAt: string) {
  const date = new Date(createdAt.replace(' ', 'T') + 'Z')
  if (Number.isNaN(date.getTime())) return createdAt
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
