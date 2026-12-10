import { test, expect } from "@playwright/test";
import POManager from "../pageobjects/POManager";
import placeOrderTestData from "../Util/placeOrderTestData.json" with { type: "json" };

test("@web Browser context playwright example", async ({ page }) => {
  const testdata = JSON.parse(JSON.stringify(placeOrderTestData));
  const poManager = new POManager(page);
  const loginPage = poManager.getLoginPage();
  await loginPage.goTo();
  await loginPage.validLogin(testdata.emailId, testdata.assignedPassword);
  //await page.waitForLoadState("networkidle");
  const dashboardPage = poManager.getDashboardPage();
  await dashboardPage.searchAndAddProductToCart(testdata.expectedProduct);
  await dashboardPage.navigateToCart();
  const cartPage = poManager.getCartPage();
  await cartPage.verifyProductDisplayedOnCartPage(testdata.expectedProduct);
  await cartPage.navigateToCheckout();
  const checkoutPage = poManager.getCheckoutPage();
  await checkoutPage.fillCardDetails("4607 4542 8893 7418", "03", "30", "330", "John Doe");
  await checkoutPage.applyCoupon("rahulshettyacademy");
  await checkoutPage.verifyCouponApplied();
  await checkoutPage.verifyPlaceHolderEmail(testdata.emailId);
  await checkoutPage.enterShippingCountry(testdata.code, testdata.country);
  await checkoutPage.navigatetoOrderSummary();

  const orderReviewPage = poManager.getOrderReviewPage();
  const orderID = await orderReviewPage.getOrderID();
  console.log(orderID);
  await orderReviewPage.clickMyOrdersLink();
  await orderReviewPage.verifyOrderDetails(orderID, testdata.emailId, testdata.expectedProduct);
});
