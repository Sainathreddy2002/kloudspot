import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://hiring-dev.internal.kloudspot.com',
        changeOrigin: true,
        secure: true,
      },
      '/socket.io': {
        target: 'https://hiring-dev.internal.kloudspot.com',
        changeOrigin: true,
        secure: true,
        ws: true,
      },
    },
  },
})
