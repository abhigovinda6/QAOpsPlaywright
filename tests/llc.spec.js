import { test, expect } from "@playwright/test";

test("Playwright test special locators", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/angularpractice/");
  await page.getByLabel("Check me out if you Love IceCreams!").check();
  await page.getByLabel("Gender").selectOption("Male");
  await page.getByLabel("Employed").click();
  await page.getByRole("button", { name: "Submit" }).click();
  await page
    .getByText(" The Form has been submitted successfully!.")
    .isVisible();
  await expect(
    page.getByText(" The Form has been submitted successfully!."),
  ).toBeVisible({ timeout: 10000 });
  await page.getByRole("link", { name: "Shop" }).click();
  await page.locator(".card-body").last().waitFor();
  await page
    .locator(".card")
    .filter({ hasText: "Blackberry" })
    .getByRole("button", { name: "Add" })
    .click();
});

test("Playwright test level timeout", async ({ page }) => {
  const slowExpect = expect.configure({ timeout: 10000 });
  page.setDefaultTimeout(20000);
  await page.goto("https://rahulshettyacademy.com/angularpractice/");
  await page.getByLabel("Check me out if you Love IceCreams!").check();
  await page.getByLabel("Gender").selectOption("Male");
  await page.getByLabel("Employed").click();
  await page.getByRole("button", { name: "Submit" }).click();
  await page
    .getByText(" The Form has been submitted successfully!.")
    .isVisible();
  await slowExpect(
    page.getByText(" The Form has been submitted successfully!."),
  ).toBeVisible();
  await page.getByRole("link", { name: "Shop" }).click({ timeout: 5000 });
  await page.locator(".card-body").last().waitFor();
  await slowExpect(page.locator("h1.my-4")).toHaveText("Shop Name");
  await page
    .locator(".card")
    .filter({ hasText: "Blackberry" })
    .getByRole("button", { name: "Add" })
    .click();
});
