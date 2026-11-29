import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3391";

export default defineConfig({
  testDir: "./tests/browser",
  workers: 2,
  use: { baseURL, reducedMotion: "reduce" },
  projects: [
    { name: "mobile", use: { viewport: { width: 390, height: 820 } } },
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
  ],
  webServer: {
    command: "bun run start --hostname 127.0.0.1 --port 3391",
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
});
