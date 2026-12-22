import { defineConfig } from '@playwright/test';

// ブラウザはこのリポジトリの node_modules の中に入れたものを使う
process.env.PLAYWRIGHT_BROWSERS_PATH ??= '0';

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  // この PC では並列数を上げるとページの読み込みが詰まって不安定になる（2 が最も速く安定）
  workers: 2,
  reporter: 'list',
  use: { baseURL: 'http://localhost:4173', browserName: 'chromium' },
  webServer: {
    command: 'npm run build && npm run preview -- --port 4173 --strictPort',
    url: 'http://localhost:4173',
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
