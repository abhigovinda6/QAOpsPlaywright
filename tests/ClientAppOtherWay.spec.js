import { test, expect } from "@playwright/test";

test("Browser context playwright example", async ({ page }) => {
  const emailId = "sam.smith54@example.com";
  const products = page.locator(".card-body");
  const expectedProduct = "iphone 13 pro";
  const email = page.getByPlaceholder("email@example.com");
  const password = page.getByPlaceholder("enter your passsword");
  const signInBtn = page.getByRole("button", { name: "Login" });
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  await email.fill(emailId);
  await password.fill("Password123!");
  await signInBtn.click();
  //await page.waitForLoadState("networkidle");
  await page.locator(".card-body").last().waitFor();
  await products
    .filter({ hasText: "ZARA COAT 3" })
    .getByRole("button", { name: "Add To Cart" })
    .click();
  await page.getByRole("listitem").getByRole("button", { name: "Cart" }).click();
  await page.locator("div.cart li").nth(0).waitFor();
  await page.getByText(expectedProduct);
  await page.getByRole("button", { name: "Checkout" }).click();
  await page.locator('input[value="4542 9931 9292 2293"]').fill("4607 4542 8893 7418");
  let selectMonth = page.locator("select.ddl").first();
  let selectYear = page.locator("select.ddl").last();
  selectMonth.selectOption("03");
  selectYear.selectOption("30");
  await page.getByText("CVV Code").locator("+ input").fill("330");
  await page.getByText("Name on Card").locator("+ input").fill("John Smith");
  await page
    .locator("div.field.small")
    .filter({ hasText: "Apply Coupon" })
    .getByRole("textbox")
    .fill("rahulshettyacademy");
  await page.getByRole("button", { name: "Apply Coupon" }).click();
  await page.locator('p:has-text("* Coupon Applied")').waitFor();
  await expect(page.getByText("* Coupon Applied")).toBeVisible();
  const placeHolderEmail = await page.locator('[class*="name"] input').first().inputValue();
  await expect(page.locator('.user__name [type="text"]').first()).toHaveText(emailId);
  expect(placeHolderEmail).toContain("sam.smith54@example.com");
  await page.locator('[placeholder*="Country"]').pressSequentially("ind", { delay: 150 });
  const dropDown = page.locator(".ta-results");
  await dropDown.waitFor();
  const countButtons = await dropDown.locator("button").count();
  for (let i = 0; i < countButtons; i++) {
    let countryText = await dropDown.locator("button").nth(i).textContent();
    console.log(`Country text: ${countryText}`);
    if (countryText.trim() === "India") {
      await dropDown.locator("button").nth(i).click();
      break;
    }
  }
  await page.locator(".action__submit").click();
  await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
  const orderID = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
  console.log(orderID);
  await page.locator('button[routerlink*="myorders"]').click();
  await page.locator("tbody").waitFor();
  const tableRows = page.locator("tbody tr");
  for (let i = 0; i < (await tableRows.count()); i++) {
    const orderDetails = await tableRows.nth(i).locator("th").textContent();
    console.log(orderDetails);
    if (orderID.includes(orderDetails)) {
      await tableRows.nth(i).locator("text=View").click();
      break;
    }
  }
  const orderDetailsID = await page.locator(".col-text").textContent();
  console.log("Order summary", orderDetailsID);
  expect(orderID.includes(orderDetailsID)).toBeTruthy();
  await expect(page.locator('div:has-text("DELIVERY ADDRESS") + p').first()).toHaveText(emailId);
  await expect(page.locator(".artwork-card-info .title")).toHaveText(expectedProduct);
});
