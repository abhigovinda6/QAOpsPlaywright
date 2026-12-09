import { test, expect } from "@playwright/test";

//test.describe.configure({ mode: "parallel" });
test.describe.configure({ mode: "serial" });
test("@web Extra validations", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  //   await page.goto('https://www.google.com');
  //   await page.goBack();
  //   await page.goForward();
  await expect(page.locator("#displayed-text")).toBeVisible();
  await page.locator("#hide-textbox").click();
  await expect(page.locator("#displayed-text")).toBeHidden();
  page.on("dialog", (dialog) => dialog.accept());
  await page.locator("#confirmbtn").click();
  await page.locator("#mousehover").hover();
  await page.getByText("Top").click();
  const iframeLocator = page.frameLocator("#courses-iframe");
  iframeLocator.locator("li [href*='lifetime']:visible").click();
  const textDisplay = await iframeLocator.locator(".text h2").textContent();
  console.log(textDisplay.split(" ")[1].trim());
});

test("Visual testing - snapshot", async ({ page }) => {
  await page.goto("https://www.google.com");
  expect(await page.screenshot()).toMatchSnapshot("fullScreenshot.png");
});

test("Playwright partial and full screenshot", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  await expect(page.locator("#displayed-text")).toBeVisible();
  await page.locator("#displayed-text").screenshot({ path: "partialScreenshot.png" });
  //await page.screenshot({ path: "fullScreenshot.png" });
});
