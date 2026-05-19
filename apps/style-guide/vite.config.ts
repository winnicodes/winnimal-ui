import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@winnimal-ui/ui':    resolve(__dirname, '../../packages/ui/src'),
      '@winnimal-ui/theme': resolve(__dirname, '../../packages/theme'),
    },
  },
})
