import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./scripts",
  testMatch: "i18n.browser.spec.ts",
  outputDir: "./test-results/i18n-browser",
  timeout: 60000,
  workers: 1,
  use: {
    launchOptions: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
      ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH }
      : {},
    browserName: "chromium",
    headless: true,
    viewport: { width: 390, height: 844 },
  },
});
