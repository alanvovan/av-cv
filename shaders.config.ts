import { defineConfig } from 'shaders/config'

export default defineConfig({
  // Components are imported from 'shaders/react'
  framework: 'react',
  // Where `npx shaders install` writes component files
  outDir: 'src/components/shaders',
  // Shaders project this codebase is connected to
  project: '8526bfb9-3065-42e3-b325-ea5d78edc5af',
})
