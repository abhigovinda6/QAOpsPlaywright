import { test, expect } from "@playwright/test";
import POManager from "../pageobjects/POManager";
import placeOrderTestDataParameter from "../Util/placeOrderTestDataParameter.json" with { type: "json" };
import { testBase } from "../Util/test-base";

const testdata = JSON.parse(JSON.stringify(placeOrderTestDataParameter));

for (const testset of testdata) {
  test(`Place order for ${testset.expectedProduct}`, async ({ page }) => {
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(testset.emailId, testset.assignedPassword);
    //await page.waitForLoadState("networkidle");
    const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.searchAndAddProductToCart(testset.expectedProduct);
    await dashboardPage.navigateToCart();
    const cartPage = poManager.getCartPage();
    await cartPage.verifyProductDisplayedOnCartPage(testset.expectedProduct);
    await cartPage.navigateToCheckout();
    const checkoutPage = poManager.getCheckoutPage();
    await checkoutPage.fillCardDetails("4607 4542 8893 7418", "03", "30", "330", "John Doe");
    await checkoutPage.applyCoupon("rahulshettyacademy");
    await checkoutPage.verifyCouponApplied();
    await checkoutPage.verifyPlaceHolderEmail(testset.emailId);
    await checkoutPage.enterShippingCountry(testset.code, testset.country);
    await checkoutPage.navigatetoOrderSummary();

    const orderReviewPage = poManager.getOrderReviewPage();
    const orderID = await orderReviewPage.getOrderID();
    console.log(orderID);
    await orderReviewPage.clickMyOrdersLink();
    await orderReviewPage.verifyOrderDetails(orderID, testset.emailId, testset.expectedProduct);
  });
}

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
  const orderID = await orderReviewPage.getOrderID();
  console.log(orderID);
  await orderReviewPage.clickMyOrdersLink();
  await orderReviewPage.verifyOrderDetails(
    orderID,
    testDataForOrder.emailId,
    testDataForOrder.expectedProduct,
  );
});
