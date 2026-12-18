import { statSync } from 'node:fs'
import { portfolio } from './src/data/portfolioData.js'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const cv = statSync(new URL('./public/' + portfolio.cv, import.meta.url), {
  throwIfNoEntry: false,
})

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: { __HAS_CV__: Boolean(cv?.isFile() && cv.size) },
})
