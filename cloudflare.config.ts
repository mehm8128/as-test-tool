import { bindings, defineConfig } from 'cf/config'
import * as entrypoint from './worker/index.ts' with { type: 'cf-worker' }

export default defineConfig({
  worker: {
    name: 'as-test-tool',
    compatibilityDate: '2026-12-20',
    compatibilityFlags: ['nodejs_compat'],
    entrypoint,
    assets: {
      notFoundHandling: 'single-page-application',
      runWorkerFirst: ['/api/*']
    },
    env: {
      APP_GITHUB_TOKEN: bindings.secret()
    },
    previewUrls: true
  }
})
