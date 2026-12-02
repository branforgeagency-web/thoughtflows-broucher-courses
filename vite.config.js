import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' => built site works from any folder/host (good for a QR-code page)
export default defineConfig({
  plugins: [react()],
  base: './',
})
