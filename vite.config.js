import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // For https://USERNAME.github.io/ use '/'.
  // For a project repository, change to '/repository-name/'.
  base: '/hemagirisai.github.io/'
})