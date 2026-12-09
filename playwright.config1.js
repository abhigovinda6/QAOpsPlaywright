// @ts-check
import { defineConfig, devices } from "@playwright/test";
import { trace } from "node:console";

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = {
  testDir: "./tests",
  workers: 6,
  retries: 2,
  timeout: 40000, // Set the default timeout for each test to 30 seconds

  expect: {
    timeout: 40000, // Set the default timeout for each expect assertion to 40 seconds
  },

  reporter: "html",

  projects: [
    {
      name: "safari",
      use: {
        actionTimeout: 10000, //for action like click
        headless: true, // Run tests in headed mode for better visibility during development
        browserName: "webkit", // Specify the browser to use (chromium, firefox, webkit)
        screenshot: "only-on-failure",
        trace: "on",
      },
    },
    {
      name: "chrome",
      use: {
        actionTimeout: 10000, //for action like click
        headless: false, // Run tests in headed mode for better visibility during development
        browserName: "chromium", // Specify the browser to use (chromium, firefox, webkit)
        screenshot: "only-on-failure",
        trace: "on",
      },
    },
    {
      name: "responsive",
      use: {
        actionTimeout: 10000, //for action like click
        headless: false, // Run tests in headed mode for better visibility during development
        browserName: "chromium", // Specify the browser to use (chromium, firefox, webkit)
        screenshot: "only-on-failure",
        trace: "on",
        viewport: { width: 375, height: 667 }, // Mobile viewport
        video: "retain-on-failure",
      },
    },
    {
      name: "Apple",
      use: {
        actionTimeout: 10000, //for action like click
        headless: false, // Run tests in headed mode for better visibility during development
        browserName: "webkit", // Specify the browser to use (chromium, firefox, webkit)
        screenshot: "only-on-failure",
        trace: "on",
        ...devices["iPhone 16 Pro Max"],
      },
    },
    {
      name: "Android",
      use: {
        actionTimeout: 10000, //for action like click
        headless: false, // Run tests in headed mode for better visibility during development
        browserName: "chromium", // Specify the browser to use (chromium, firefox, webkit)
        screenshot: "only-on-failure",
        trace: "on",
        ...devices["Pixel 9 Pro XL"],
      },
    },
    {
      name: "SSL Certificate",
      use: {
        actionTimeout: 10000, //for action like click
        headless: false, // Run tests in headed mode for better visibility during development
        browserName: "chromium", // Specify the browser to use (chromium, firefox, webkit)
        screenshot: "only-on-failure",
        trace: "on",
        ignoreHTTPSErrors: true,
        permissions: ["geolocation"],
      },
    },
  ],
};

export default config;
// Playwright to consume across entire project available across all test files in the project
