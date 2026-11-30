import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { staticCv } from './src/content/static-cv.ts'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'static-cv',
      transformIndexHtml() {
        return [{ tag: 'noscript', children: staticCv(), injectTo: 'body' }]
      },
    },
  ],
})
