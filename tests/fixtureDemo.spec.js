import { test, expect } from "@playwright/test";
import { customTest } from "../Util/fixture.spec";

customTest(
  "Testing customized fixture",
  async ({ authenticatedPage, createOrder, testDataOrders }) => {
    authenticatedPage.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await authenticatedPage.locator('button[routerlink*="myorders"]').click();
    await authenticatedPage.locator("tbody").waitFor();
    await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();
    console.log(testDataOrders.productName);
  },
);
