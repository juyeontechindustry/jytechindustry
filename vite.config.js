import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: [
      'c697af44fc5d.ngrok-free.app' // ngrok에서 발급받은 주소를 여기에 추가
    ]
  }
})
