import { defineConfig } from "@playwright/test";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
if (existsSync(".qa/browsers"))
  process.env.PLAYWRIGHT_BROWSERS_PATH = resolve(".qa/browsers");
export default defineConfig({
  testDir: "tests/e2e",
  timeout: 45000,
  workers: 2,
  use: { baseURL: "http://127.0.0.1:4189", screenshot: "only-on-failure" },
  webServer: {
    command: "npm run dev -- --port 4189 --strictPort",
    url: "http://127.0.0.1:4189",
    reuseExistingServer: true,
    timeout: 60000,
  },
});
