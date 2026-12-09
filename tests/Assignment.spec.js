import { test, expect } from "@playwright/test";
import { generateReadableEmail } from "../Util/randomEmailGenerator";

test("Browser context playwright example", async ({ page }) => {
  const footerText = page.locator(".login-wrapper-footer-text");
  const firstName = page.locator("#firstName");
  const lastName = page.locator("[type='lastName']");
  const email = page.locator("#userEmail");
  const userPhone = page.locator("#userMobile");
  const selectDropdown = page.locator(".custom-select.ng-untouched.ng-pristine.ng-valid");
  const rdioBtn = page.locator("input[value='Male']");
  const password = page.locator("#userPassword");
  const confirmPassword = page.locator("#confirmPassword");
  const checkBox = page.locator("[type='checkbox']");
  const registerBtn = page.locator("#login");
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  await footerText.click();
  await firstName.fill("John");
  await lastName.fill("Doe");
  const emailAddress = generateReadableEmail();
  await email.fill(emailAddress);
  console.log(`Generated email address: ${emailAddress}`);
  await userPhone.fill("1234567890");

  await selectDropdown.selectOption({ label: "Doctor" });
  await rdioBtn.check();
  await password.fill("Password123!");
  await confirmPassword.fill("Password123!");
  await checkBox.check();
  await registerBtn.click();
  await expect(page.locator(".login-wrapper h1")).toHaveText("Account Created Successfully");
  await page.locator(".btn.btn-primary").click();
  await email.fill(emailAddress);
  await password.fill("Password123!");
  await registerBtn.click();
  const cardBodyText = await page.locator(".card-body b").first().textContent();
  console.log(`Card body text: ${cardBodyText}`);
});
