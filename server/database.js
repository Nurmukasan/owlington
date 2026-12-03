/**
 * Подключение к базе данных SQLite и все SQL-запросы для таблицы users.
 *
 * Файл базы — server/database.db. Он создаётся автоматически при первом
 * запуске сервера и сохраняется между перезапусками.
 *
 * Все запросы с пользовательскими данными — параметризованные (`?` / `@name`):
 * значения передаются отдельно от текста SQL, поэтому SQL-инъекция невозможна.
 */
import Database from 'better-sqlite3'
import { fileURLToPath } from 'node:url'

const DB_PATH = process.env.DB_PATH ?? fileURLToPath(new URL('./database.db', import.meta.url))

export const db = new Database(DB_PATH)
db.pragma('journal_mode = WAL')
db.pragma('foreign_keys = ON')

// Задание 2: таблица users.
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    username      TEXT    NOT NULL,
    email         TEXT    NOT NULL UNIQUE,
    password_hash TEXT    NOT NULL,
    created_at    TEXT    NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`)

// Проверка успешного создания таблицы.
const table = db.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'users'").get()
if (!table) throw new Error('Таблица users не создана')

const insertUser = db.prepare(
  'INSERT INTO users (username, email, password_hash) VALUES (@username, @email, @passwordHash)',
)
const selectByEmail = db.prepare('SELECT id, username, email, password_hash, created_at FROM users WHERE email = ?')
// Без password_hash: эти данные уходят на клиент.
const selectPublicById = db.prepare('SELECT id, username, email, created_at FROM users WHERE id = ?')
const updateUsername = db.prepare('UPDATE users SET username = ? WHERE id = ?')
const deleteById = db.prepare('DELETE FROM users WHERE id = ?')

/** @returns {number} id нового пользователя */
export function createUser({ username, email, passwordHash }) {
  return Number(insertUser.run({ username, email, passwordHash }).lastInsertRowid)
}

export const findUserByEmail = (email) => selectByEmail.get(email) ?? null

export const findPublicUserById = (id) => selectPublicById.get(id) ?? null

/** @returns {boolean} была ли изменена строка */
export const setUsername = (id, username) => updateUsername.run(username, id).changes > 0

/** @returns {boolean} была ли удалена строка */
export const deleteUser = (id) => deleteById.run(id).changes > 0
