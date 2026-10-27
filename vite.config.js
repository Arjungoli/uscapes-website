import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0', // Listen on all network interfaces
    port: 3000,
    allowedHosts: [
      'uscapes.ai',
      'www.uscapes.ai',
      'localhost',
      '54.177.5.112'
    ],
    // If you need to proxy API requests to 54.177.5.112, uncomment below:
    // proxy: {
    //   '/api': {
    //     target: 'http://54.177.5.112:PORT',
    //     changeOrigin: true,
    //   }
    // }
  },
})

