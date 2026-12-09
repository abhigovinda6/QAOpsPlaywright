import { test, expect } from "@playwright/test";
import POManager from "../pageobject_ts/POManager";
import placeOrderTestData from "../Util_ts/placeOrderTestData.json" with { type: "json" };
import { testBase } from "../Util_ts/test-base";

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
  const orderID: any = await orderReviewPage.getOrderID();
  console.log(orderID);
  await orderReviewPage.clickMyOrdersLink();
  await orderReviewPage.verifyOrderDetails(orderID, testdata.emailId, testdata.expectedProduct);
});

testBase("Browser context playwright example", async ({ page, testDataForOrder }) => {
  const poManager = new POManager(page);
  const loginPage = poManager.getLoginPage();
  await loginPage.goTo();
  await loginPage.validLogin(testDataForOrder.emailId, testDataForOrder.assignedPassword);
  //await page.waitForLoadState("networkidle");
  const dashboardPage = poManager.getDashboardPage();
  await dashboardPage.searchAndAddProductToCart(testDataForOrder.expectedProduct);
  await dashboardPage.navigateToCart();
  const cartPage = poManager.getCartPage();
  await cartPage.verifyProductDisplayedOnCartPage(testDataForOrder.expectedProduct);
  await cartPage.navigateToCheckout();
  const checkoutPage = poManager.getCheckoutPage();
  await checkoutPage.fillCardDetails("4607 4542 8893 7418", "03", "30", "330", "John Doe");
  await checkoutPage.applyCoupon("rahulshettyacademy");
  await checkoutPage.verifyCouponApplied();
  await checkoutPage.verifyPlaceHolderEmail(testDataForOrder.emailId);
  await checkoutPage.enterShippingCountry(testDataForOrder.code, testDataForOrder.country);
  await checkoutPage.navigatetoOrderSummary();

  const orderReviewPage = poManager.getOrderReviewPage();
  const orderID: any = await orderReviewPage.getOrderID();
  console.log(orderID);
  await orderReviewPage.clickMyOrdersLink();
  await orderReviewPage.verifyOrderDetails(
    orderID,
    testDataForOrder.emailId,
    testDataForOrder.expectedProduct,
  );
});
