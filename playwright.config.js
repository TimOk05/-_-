import { defineConfig } from '@playwright/test';
import os from 'node:os';
import path from 'node:path';
export default defineConfig({
  testDir: './tests',
  outputDir: path.join(os.tmpdir(), 'studio-ells-qa', 'test-results'),
  fullyParallel: false,
  workers: 1,
  reporter: 'list',
  use: { baseURL: 'http://127.0.0.1:4187/-_-/', browserName: 'chromium', trace: 'retain-on-failure' },
  projects: [
    { name: 'mobile', use: { viewport: { width:390, height:844 }, isMobile:true, hasTouch:true } },
    { name: 'tablet', use: { viewport: { width:768, height:1024 } } },
    { name: 'desktop', use: { viewport: { width:1440, height:1000 } } }
  ],
  webServer: { command:'npm run dev', url:'http://127.0.0.1:4187/-_-/', reuseExistingServer:false, timeout:30000 }
});
