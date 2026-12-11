import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Relative base './' ensures the site works on GitHub Pages (project or custom domain) out of the box
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
