/**
 * Сервер Owlington: Node.js + Express + SQLite.
 *
 *   npm run server        — API на http://localhost:3000
 *   npm run dev           — сайт (Vite) на http://localhost:5173, /api проксируется на сервер
 *   npm run build && npm start — сервер отдаёт и API, и собранный сайт из dist/
 */
import express from 'express'
import session from 'express-session'
import bcrypt from 'bcryptjs'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { createUser, deleteUser, findPublicUserById, findUserByEmail, setUsername } from './database.js'

const PORT = Number(process.env.PORT ?? 3000)
const MIN_PASSWORD = 8
const MAX_USERNAME = 40
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const app = express()
app.use(express.json({ limit: '10kb' }))
app.use(
  session({
    name: 'owlington.sid',
    secret: process.env.SESSION_SECRET ?? 'owlington-dev-secret-change-me',
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    },
  }),
)

const clean = (value) => (typeof value === 'string' ? value.trim() : '')
const normalizeEmail = (value) => clean(value).toLowerCase()

/** Имя: 2–40 символов, без управляющих символов и угловых скобок. */
function validateUsername(username) {
  if (!username) return 'Please enter a username.'
  if (username.length < 2) return 'The username must be at least 2 characters.'
  if (username.length > MAX_USERNAME) return `The username must be at most ${MAX_USERNAME} characters.`
  if (/[<>\p{Cc}]/u.test(username)) return 'The username contains characters that are not allowed.'
  return null
}

/** Пускает дальше только авторизованных; id пользователя берётся из серверной сессии. */
function requireAuth(req, res, next) {
  if (!req.session.userId) return res.status(401).json({ error: 'Please log in first.' })
  next()
}

/** Пользователь для клиента: без password_hash. */
const toClient = (row) => ({
  id: row.id,
  username: row.username,
  email: row.email,
  createdAt: row.created_at,
})

// ---------------------------------------------------------------- Задание 3

app.post('/api/register', async (req, res) => {
  const username = clean(req.body?.username)
  const email = normalizeEmail(req.body?.email)
  const password = typeof req.body?.password === 'string' ? req.body.password : ''

  if (!username || !email || !password) return res.status(400).json({ error: 'Please fill in every field.' })
  const nameError = validateUsername(username)
  if (nameError) return res.status(400).json({ error: nameError })
  if (!EMAIL_RE.test(email)) return res.status(400).json({ error: 'Please enter a valid email address.' })
  if (password.length < MIN_PASSWORD)
    return res.status(400).json({
      error: `The password must be at least ${MIN_PASSWORD} characters.`,
    })

  try {
    if (findUserByEmail(email)) return res.status(409).json({ error: 'An account with this email already exists.' })

    const passwordHash = await bcrypt.hash(password, 10)
    const id = createUser({ username, email, passwordHash })
    res.status(201).json({ message: 'Your account is ready. You can log in now.', id })
  } catch (err) {
    if (err?.code === 'SQLITE_CONSTRAINT_UNIQUE')
      return res.status(409).json({ error: 'An account with this email already exists.' })
    console.error('Ошибка регистрации:', err)
    res.status(500).json({ error: 'Could not save your account. Please try again later.' })
  }
})

// ---------------------------------------------------------------- Задание 4

app.post('/api/login', async (req, res) => {
  const email = normalizeEmail(req.body?.email)
  const password = typeof req.body?.password === 'string' ? req.body.password : ''
  if (!email || !password) return res.status(400).json({ error: 'Please enter your email and password.' })

  try {
    const user = findUserByEmail(email)
    const ok = user ? await bcrypt.compare(password, user.password_hash) : false
    // Одинаковое сообщение: не раскрываем, существует ли такая почта.
    if (!ok) return res.status(401).json({ error: 'Wrong email or password.' })

    // Новый id сессии после входа — защита от фиксации сессии.
    req.session.regenerate((err) => {
      if (err) return res.status(500).json({ error: 'Could not start a session.' })
      req.session.userId = user.id
      res.json({ message: 'Logged in.', user: toClient(user) })
    })
  } catch (err) {
    console.error('Ошибка входа:', err)
    res.status(500).json({ error: 'Could not log in. Please try again later.' })
  }
})

app.post('/api/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('owlington.sid')
    res.json({ message: 'Logged out.' })
  })
})

// ---------------------------------------------------------------- Задание 5

app.get('/api/profile', requireAuth, (req, res) => {
  const user = findPublicUserById(req.session.userId)
  if (!user) {
    // Аккаунт удалён, а сессия осталась.
    return req.session.destroy(() => res.status(401).json({ error: 'Please log in first.' }))
  }
  res.json({ user: toClient(user) })
})

// ---------------------------------------------------------------- Задание 6

app.post('/api/profile/update', requireAuth, (req, res) => {
  const username = clean(req.body?.username)
  const nameError = validateUsername(username)
  if (nameError) return res.status(400).json({ error: nameError })

  try {
    // id — только из сессии; id из тела запроса игнорируется.
    setUsername(req.session.userId, username)
    const user = findPublicUserById(req.session.userId)
    if (!user) return res.status(404).json({ error: 'Account not found.' })
    res.json({ message: 'Changes saved.', user: toClient(user) })
  } catch (err) {
    console.error('Ошибка обновления профиля:', err)
    res.status(500).json({ error: 'Could not save the changes.' })
  }
})

// ---------------------------------------------------------------- Задание 8

app.delete('/api/profile', requireAuth, (req, res) => {
  try {
    deleteUser(req.session.userId)
  } catch (err) {
    console.error('Ошибка удаления аккаунта:', err)
    return res.status(500).json({ error: 'Could not delete the account.' })
  }
  req.session.destroy(() => {
    res.clearCookie('owlington.sid')
    res.json({ message: 'Account deleted.' })
  })
})

app.use('/api', (_req, res) => res.status(404).json({ error: 'Not found.' }))

// Собранный сайт (npm run build), если он есть.
const dist = fileURLToPath(new URL('../dist', import.meta.url))
if (existsSync(dist)) {
  app.use(express.static(dist))
  app.get(/^(?!\/api).*/, (_req, res) => res.sendFile('index.html', { root: dist }))
}

app.use((err, _req, res, _next) => {
  if (err?.type === 'entity.parse.failed') return res.status(400).json({ error: 'Malformed JSON.' })
  console.error(err)
  res.status(500).json({ error: 'Internal server error.' })
})

app.listen(PORT, () => console.log(`Owlington server: http://localhost:${PORT}`))
