import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:4372";
export default defineConfig({
  testDir: "./tests",
  testMatch: /.*\.spec\.ts/,
  use: { baseURL, reducedMotion: "reduce", launchOptions: { executablePath: process.env.CHROME_PATH } },
  workers: 1,
  reporter: "list",
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 4372 --ignore-lock",
    url: baseURL,
    reuseExistingServer: true,
  },
});
