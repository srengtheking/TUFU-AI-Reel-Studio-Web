import process from 'node:process'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves the site from a folder; Vercel serves it from the root.
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
})
