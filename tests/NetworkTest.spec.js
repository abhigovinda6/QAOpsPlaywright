import { test, expect, request } from "@playwright/test";
import { ApiUtils } from "../Util/ApiUtils";
const payLoad = { userEmail: "sam.smith54@example.com", userPassword: "Password123!" };
const orderPayload = {
  orders: [{ country: "Canada", productOrderedId: "6960eac0c941646b7a8b3e68" }],
};
const fakePayLoadOrders = { data: [], message: "No Orders" };
let response;

test.beforeAll(async () => {
  const apiContext = await request.newContext();
  const apiUtils = new ApiUtils(apiContext, payLoad);
  response = await apiUtils.createOrder(orderPayload);
});

test("Browser context playwright example", async ({ page }) => {
  const emailId = "sam.smith54@example.com";
  await page.addInitScript((value) => {
    window.localStorage.setItem("token", value);
  }, response.token);
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  //await page.waitForLoadState("networkidle");
  await page.route(
    "https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
    async (route) => {
      const response = await page.request.fetch(route.request());
      const body = JSON.stringify(fakePayLoadOrders);
      route.fulfill({
        response,
        body,
      });
    },
  );
  await page.locator('button[routerlink*="myorders"]').click();
  await expect(page.locator(".mt-4")).toHaveText(
    " You have No Orders to show at this time. Please Visit Back Us ",
  );
});
