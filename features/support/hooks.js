import { Before, After, BeforeStep, AfterStep, Status } from "@cucumber/cucumber";
import { chromium } from "@playwright/test";
import POManager from "../../pageobjects/POManager.js";

// Synchronous
Before(async function () {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  this.page = await context.newPage();
  this.poManager = new POManager(this.page);
});

BeforeStep(function () {
  // This hook will be executed before all steps in a scenario with tag @foo
});

AfterStep(async function ({ result }) {
  // This hook will be executed after all steps, and take a screenshot on step failure
  if (result.status === Status.FAILED) {
    await this.page.screenshot({ path: "failed-step.png" });
  }
});

After(async function () {
  await this.page.close();
  await this.page.context().close();
  console.log("Browser closed");
});
