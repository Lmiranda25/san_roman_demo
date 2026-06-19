import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

// Con dominio propio (sanroman.medikagency.com) el sitio se sirve desde la
// raíz, por eso base: '/'. Si volvieras a usar la URL de GitHub Pages
// (usuario.github.io/san_roman_demo/), el base debería ser '/san_roman_demo/'.
export default defineConfig({
  plugins: [react()],
  base: '/',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
