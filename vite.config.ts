import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Vercel builds on every push, so the build date is the footer's "last push" date
const lastPush = new Date()
  .toLocaleDateString('en-US', { timeZone: 'America/New_York', dateStyle: 'medium' })
  .toLowerCase()

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: { __LAST_PUSH__: JSON.stringify(lastPush) },
})
