import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/

export default defineConfig({
  plugins: [react(),tailwindcss()],
  server: {
    proxy: {
      '/auth': {
        target: 'http://localhost:22005',
        changeOrigin: true,
        secure: false,
      },
      '/api': {
        target: 'http://localhost:22005',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
      '/sockets': {
        target: 'http://localhost:22005',
        ws: true, 
      },
        '/uploads': {
        target: 'http://localhost:22005',
        changeOrigin: true,
        secure: false,
      },
      '/posts': {
        target: 'http://localhost:22005',
        changeOrigin: true,
        secure: false,
      }
    }
  }
  }
)

