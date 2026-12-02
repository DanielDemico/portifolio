import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

const page = (path: string) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    // Duas páginas: a home e /projects/ (projects/index.html vira dist/projects/index.html,
    // que o nginx padrão já serve em /projects/ sem configuração extra).
    rolldownOptions: {
      input: {
        main: page('./index.html'),
        projects: page('./projects/index.html'),
      },
    },
  },
})
