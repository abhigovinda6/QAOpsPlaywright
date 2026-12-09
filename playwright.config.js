// @ts-check
import { defineConfig, devices } from "@playwright/test";
import { trace } from "node:console";

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = {
  testDir: "./tests",
  retries: 2,
  timeout: 40000, // Set the default timeout for each test to 30 seconds

  expect: {
    timeout: 40000, // Set the default timeout for each expect assertion to 40 seconds
  },

  reporter: "html",
  use: {
    actionTimeout: 10000, //for action like click
    headless: true, // Run tests in headed mode for better visibility during development
    browserName: "chromium", // Specify the browser to use (chromium, firefox, webkit)
    screenshot: "on",
    trace: "on",
  },
};

export default config;
// Playwright to consume across entire project available across all test files in the project
