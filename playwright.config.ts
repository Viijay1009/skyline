import { defineConfig, devices } from "@playwright/test";

// Runs against a production build. Start it yourself (see README "Testing") or let Playwright do it.
// The appointment tests expect the app to send mail to the local sink: `node scripts/smtp-sink.mjs`.
const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3100";

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60_000,
  fullyParallel: true,
  workers: process.env.CI ? 2 : 4,
  reporter: [["list"]],
  use: { baseURL, trace: "retain-on-failure" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: "npm run start -- -p 3100",
    url: baseURL,
    reuseExistingServer: true,
    timeout: 120_000,
    env: {
      SMTP_HOST: "127.0.0.1",
      SMTP_PORT: "2525",
      SMTP_SECURE: "false",
      SMTP_REQUIRE_TLS: "false",
      SMTP_USER: "test",
      SMTP_PASSWORD: "test",
      SMTP_FROM: "Skyline Website <noreply@skylinehealthcare.in>",
      HOSPITAL_NOTIFICATION_EMAIL: "appointments@example.com",
    },
  },
});
