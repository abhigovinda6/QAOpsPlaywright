import { test, expect } from "@playwright/test";

test("Browser context playwright example", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  const userName = page.locator("#username");
  const password = page.locator('input[type="password"]');
  const signInBtn = page.locator("#signInBtn");
  await page.route("**/*.{png,jpg,jpeg}", (route) => route.abort());
  await page.on("request", (request) => console.log(request.url()));
  await page.on("response", (response) => console.log(response.url(), response.status()));
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  console.log(await page.title());
  await userName.fill("RahulshettyAcademy");
  await password.fill("YourPasswordHere");
  await signInBtn.click();
  console.log(await page.locator('[style*="block"]').textContent());
  await expect(page.locator('[style*="block"]')).toContainText("Incorrect");
  await userName.fill("");
  await userName.fill("rahulshettyacademy");
  await password.fill("");
  await password.fill("Learning@830$3mK2");
  await signInBtn.click();
  //await page.pause();
  console.log(await page.locator(".card-body a").first().textContent());
  console.log(await page.locator(".card-body a").nth(1).textContent());
});

// if the we do not want to inject cookies, plugins and just want a default browser context just use page
test("Page playwright example", async ({ page }) => {
  // Playwright automatically creates a default context and page under the hood
  await page.goto("https://www.google.com");
  console.log(await page.title());
  await expect(page).toHaveTitle("Google");
});

test("Ui controls", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  const userName = page.locator("#username");
  const password = page.locator('input[type="password"]');
  const linkText = page.locator("[href*='documents-request']");
  await userName.fill("rahulshettyacademy");
  await password.fill("Learning@830$3mK2");
  const selectDropdown = page.locator("select.form-control");
  await selectDropdown.selectOption("Teacher");
  await page.locator(".radiotextsty").nth(1).click();
  await page.locator("#okayBtn").click();
  console.log(await page.locator(".radiotextsty").nth(1).isChecked());
  await expect(page.locator(".radiotextsty").nth(1)).toBeChecked();
  await page.locator("#terms").click();
  await expect(page.locator("#terms")).toBeChecked();
  await page.locator("#terms").uncheck();
  expect(await page.locator("#terms").isChecked()).toBeFalsy();
  await expect(linkText).toHaveAttribute("class", "blinkingText");
});

test("Child window handling", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  const linkText = page.locator("[href*='documents-request']");
  const [newPage] = await Promise.all([context.waitForEvent("page"), linkText.click()]);
  console.log(await newPage.locator(".red").textContent());
  const helperText = await newPage.locator(".red").textContent();
  const split = helperText.split("@");
  const domain = split[1].split(" ")[0];
  console.log(domain);
  await page.locator("#username").fill(domain);
  console.log(await page.locator("#username").inputValue());
});
