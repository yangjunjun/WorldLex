import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: 'tests',
  workers: 1,
  use: {
    baseURL: 'http://127.0.0.1:4178',
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: {
    command: 'pnpm --filter @worldlex/web preview --host 127.0.0.1 --port 4178 --strictPort',
    url: 'http://127.0.0.1:4178',
  },
})
