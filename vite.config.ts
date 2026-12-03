import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.GITHUB_PAGES === 'true' ? '/owlington/' : '/',
  plugins: [react()],
  // Accounts live on the Express + SQLite server (npm run server).
  server: { proxy: { '/api': 'http://localhost:3000' } },
})
