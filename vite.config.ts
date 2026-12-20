import { cloudflare } from '@cloudflare/vite-plugin'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), cloudflare()],
  environments: {
    ssr: {
      resolve: {
        // Wrangler と同様に browser フィールドを優先し、debug などが Node.js 版に解決されないようにする
        mainFields: ['browser', 'module', 'jsnext:main', 'jsnext']
      }
    }
  }
})
