import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/qwen': {
        target: 'https://afapikeypython.azurewebsites.net',
        changeOrigin: true,
        secure: true,
      },
      '/api/gemini': {
        target: 'https://afapikeypython.azurewebsites.net',
        changeOrigin: true,
        secure: true,
      },
    },
  },
})
