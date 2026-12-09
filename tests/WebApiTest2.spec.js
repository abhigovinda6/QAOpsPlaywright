import { test, expect } from "@playwright/test";

let webContext;
const emailId = "sam.smith54@example.com";

test.beforeAll(async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  const email = page.locator("#userEmail");
  const password = page.locator("#userPassword");
  const signInBtn = page.locator("#login");
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  await email.fill(emailId);
  await password.fill("Password123!");
  await signInBtn.click();
  await page.waitForLoadState("networkidle");
  await context.storageState({ path: "state.json" });
});

test(" @API Browser context playwright example", async ({ browser }) => {
  webContext = await browser.newContext({ storageState: "state.json" });
  const page = await webContext.newPage();
  const products = page.locator(".card-body");
  const expectedProduct = "iphone 13 pro";
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  //await page.waitForLoadState("networkidle");
  await page.locator(".card-body b").last().waitFor();
  const cardBodyText = await page.locator(".card-body b").allTextContents();
  console.log(`Card body text: ${cardBodyText}`);
  const productCount = await products.count();
  for (let i = 0; i < productCount; i++) {
    if ((await products.nth(i).locator("b").textContent()) == expectedProduct) {
      await products.nth(i).locator("text= Add To Cart").click();
      break;
    }
  }
  await page.locator('[routerlink*="cart"]').click();
  await page.locator("div.cart li").last().waitFor();
  const isVisible = await page.locator(`h3:has-text("${expectedProduct}")`).isVisible();
  console.log(isVisible);
  expect(isVisible).toBeTruthy();
  await page.locator("text=Checkout").click();
  await page.locator('input[value="4542 9931 9292 2293"]').fill("4607 4542 8893 7418");
  let selectMonth = page.locator("select.ddl").first();
  let selectYear = page.locator("select.ddl").last();
  selectMonth.selectOption("03");
  selectYear.selectOption("30");
  await page.locator('div:has-text("CVV Code ") + input').fill("330");
  await page.locator('div:has-text("Name on Card ") + input').fill("John Doe");
  await page.locator('[name="coupon"]').fill("rahulshettyacademy");
  await page.locator("button[type='submit']").click();
  await page.locator('p:has-text("* Coupon Applied")').waitFor();
  const couponVisible = await page.locator('p:has-text("* Coupon Applied")').isVisible();
  expect(couponVisible).toBeTruthy();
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
  const orderID = await page.locator(".em-spacer-1 .ng-star-inserted").nth(0).textContent();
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

test("Count the titles", async ({ browser }) => {
  const page = await webContext.newPage();
  const products = page.locator(".card-body");
  const expectedProduct = "iphone 13 pro";
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  //await page.waitForLoadState("networkidle");
  await page.locator(".card-body b").last().waitFor();
  const cardBodyText = await page.locator(".card-body b").allTextContents();
  console.log(`Card body text: ${cardBodyText}`);
});
