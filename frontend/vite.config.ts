import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:22005',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
      // ── CHANGED: abrami's Stack A endpoints live at the root paths,
      // so proxy them straight through (no /api rewrite).
      '/auth': {
        target: 'http://localhost:22005',
        changeOrigin: true,
      },
      '/posts': {
        target: 'http://localhost:22005',
        changeOrigin: true,
      },
      '/uploads': {
        target: 'http://localhost:22005',
        changeOrigin: true,
      },
      '/sockets': {
        target: 'http://localhost:22005',
        ws: true, 
      },
    },
  },
})