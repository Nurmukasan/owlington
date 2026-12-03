/**
 * Задание 7: проверка, что база данных работает и данные переживают перезапуск сервера.
 * Запуск: npm run test:server
 */
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, test } from 'node:test'
import Database from 'better-sqlite3'

const dir = mkdtempSync(join(tmpdir(), 'owlington-'))
const DB_PATH = join(dir, 'test.db')
const PORT = 3999
const base = `http://localhost:${PORT}/api`
let server

async function start() {
  server = spawn(process.execPath, ['server/index.js'], {
    env: { ...process.env, PORT: String(PORT), DB_PATH },
    stdio: ['ignore', 'pipe', 'inherit'],
  })
  await new Promise((resolve) => server.stdout.once('data', resolve))
}

async function stop() {
  const exited = new Promise((resolve) => server.once('exit', resolve))
  server.kill()
  await exited
}

after(async () => {
  if (server.exitCode === null) await stop()
  rmSync(dir, { recursive: true, force: true })
})

/** A tiny client that keeps the session cookie. */
function client() {
  let cookie = ''
  return async (path, { method, body } = {}) => {
    const res = await fetch(base + path, {
      method: method ?? (body ? 'POST' : 'GET'),
      headers: { ...(body && { 'Content-Type': 'application/json' }), ...(cookie && { Cookie: cookie }) },
      body: body && JSON.stringify(body),
    })
    const set = res.headers.get('set-cookie')
    if (set) cookie = set.split(';')[0]
    return { status: res.status, data: await res.json() }
  }
}

const email = 'test.owl@example.com'
const password = 'moonlight-123'

test('register, log in, edit, survive a restart, delete', async () => {
  await start()
  const api = client()

  // Регистрация
  assert.equal((await api('/register', { body: { username: 'Test Owl', email, password } })).status, 201)
  assert.equal((await api('/register', { body: { username: 'Twin', email, password } })).status, 409)
  assert.equal((await api('/register', { body: { username: '', email: 'x@y.z', password } })).status, 400)

  // Пользователь есть в таблице users, пароль — только хеш bcrypt
  const row = new Database(DB_PATH, { readonly: true }).prepare('SELECT * FROM users WHERE email = ?').get(email)
  assert.equal(row.username, 'Test Owl')
  assert.notEqual(row.password_hash, password)
  assert.match(row.password_hash, /^\$2[aby]\$/)

  // Личный кабинет закрыт без входа
  assert.equal((await api('/profile')).status, 401)

  // Вход
  assert.equal((await api('/login', { body: { email, password: 'wrong-password' } })).status, 401)
  assert.equal((await api('/login', { body: { email: 'TEST.OWL@example.com', password } })).status, 200)

  // Профиль: без хеша пароля
  const { data } = await api('/profile')
  assert.equal(data.user.email, email)
  assert.ok(data.user.createdAt)
  assert.equal(JSON.stringify(data).includes('password'), false)

  // Изменение имени: id из формы игнорируется
  assert.equal((await api('/profile/update', { body: { username: '<b>' } })).status, 400)
  const upd = await api('/profile/update', { body: { username: 'Night Owl', id: 999 } })
  assert.equal(upd.data.user.username, 'Night Owl')

  // SQL-инъекция в почте ничего не находит
  assert.equal((await api('/login', { body: { email: "' OR 1=1 --", password } })).status, 401)

  // Перезапуск сервера
  await stop()
  await start()
  const again = client()
  const relog = await again('/login', { body: { email, password } })
  assert.equal(relog.status, 200)
  assert.equal(relog.data.user.username, 'Night Owl')

  // Удаление аккаунта завершает сессию, войти больше нельзя
  assert.equal((await again('/profile', { method: 'DELETE' })).status, 200)
  assert.equal((await again('/profile')).status, 401)
  assert.equal((await again('/login', { body: { email, password } })).status, 401)
  await stop()
})
