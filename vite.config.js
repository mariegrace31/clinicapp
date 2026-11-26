import { fileURLtoPath, URL} from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(),tailwindcss()],
  resolve: {
    alias: {
      '@components': fileURLtoPath(new URL('./src/components', import.meta.url)),
      '@assets': fileURLtoPath(new URL('./src/assets', import.meta.url))
    }
  }
})
