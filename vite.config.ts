import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/solaredge-api': {
        target: 'https://monitoringapi.solaredge.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/solaredge-api/, '')
      }
    }
  }
})
