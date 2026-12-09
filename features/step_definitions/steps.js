import { Given, When, Then } from "@cucumber/cucumber";
import { chromium, expect } from "@playwright/test";
import POManager from "../../pageobjects/POManager.js";

Given(
  "login to ecommerce application with {string} and {string}",
  { timeout: 10000 },
  async function (username, password) {
    const loginPage = this.poManager.getLoginPage();
    await loginPage.goTo();
    this.username = username;
    this.password = password;
    await loginPage.validLogin(username, password);
  },
);

When(
  "search for product {string} and add to cart",
  { timeout: 10000 },
  async function (expectedProduct) {
    // Write code here that turns the phrase above into concrete actions
    const dashboardPage = this.poManager.getDashboardPage();
    this.expectedProduct = expectedProduct;
    await dashboardPage.searchAndAddProductToCart(this.expectedProduct);
    await dashboardPage.navigateToCart();
  },
);

Then("the product should be visible or displayed in the cart", async function () {
  // Write code here that turns the phrase above into concrete actions
  const cartPage = this.poManager.getCartPage();
  await cartPage.verifyProductDisplayedOnCartPage(this.expectedProduct);
  await cartPage.navigateToCheckout();
});

When("enter the details and place the order", async function () {
  // Write code here that turns the phrase above into concrete actions
  const checkoutPage = this.poManager.getCheckoutPage();
  await checkoutPage.fillCardDetails("4607 4542 8893 7418", "03", "30", "330", "John Doe");
  await checkoutPage.applyCoupon("rahulshettyacademy");
  await checkoutPage.verifyCouponApplied();
  await checkoutPage.verifyPlaceHolderEmail(this.username);
  await checkoutPage.enterShippingCountry("Ind", "India");
  await checkoutPage.navigatetoOrderSummary();
});

Then("verify order in the order history", async function () {
  // Write code here that turns the phrase above into concrete actions
  const orderReviewPage = this.poManager.getOrderReviewPage();
  const orderID = await orderReviewPage.getOrderID();
  console.log(orderID);
  await orderReviewPage.clickMyOrdersLink();
  await orderReviewPage.verifyOrderDetails(orderID, this.username, this.expectedProduct);
});
