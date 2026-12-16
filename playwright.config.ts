import { defineConfig, devices } from "@playwright/test";
export default defineConfig({
  testDir: "./tests/browser",
  fullyParallel: false,
  workers: 2,
  timeout: 30000,
  reporter: "list",
  use: { baseURL: "http://127.0.0.1:3218", trace: "retain-on-failure", reducedMotion: "reduce" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 1000 } } },
    { name: "mobile", use: { ...devices["Pixel 7"], viewport: { width: 390, height: 844 } } },
  ],
  webServer: [
    { command: "npm run start -- --hostname 127.0.0.1 --port 3218", url: "http://127.0.0.1:3218", reuseExistingServer: false, env: { CONSULTATION_DELIVERY_ENABLED: "false" } },
    // Synthetic credentials only; browser delivery tests intercept requests.
    { command: "npm run start -- --hostname 127.0.0.1 --port 3219", url: "http://127.0.0.1:3219", reuseExistingServer: false, env: { CONSULTATION_DELIVERY_ENABLED: "true", CONSULTATION_WEBHOOK_URL: "https://receiver.example.test/lead", CONSULTATION_WEBHOOK_TOKEN: "synthetic-browser-test" } },
  ],
});
