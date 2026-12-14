import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/Rick-and-Morty-characters-react/',
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
})
