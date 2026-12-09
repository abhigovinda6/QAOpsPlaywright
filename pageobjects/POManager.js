import LoginPage from "./LoginPage.js";
import DashboardPage from "./DashboardPage.js";
import CartPage from "./CartPage.js";
import CheckoutPage from "./CheckoutPage.js";
import OrderReviewPage from "./OrderReviewPage.js";

class POManager {
  constructor(page) {
    this.page = page;
    this.loginPage = new LoginPage(this.page);
    this.dashboardPage = new DashboardPage(this.page);
    this.cartPage = new CartPage(this.page);
    this.checkoutPage = new CheckoutPage(this.page);
    this.orderReviewPage = new OrderReviewPage(this.page);
  }
  getLoginPage() {
    return this.loginPage;
  }
  getDashboardPage() {
    return this.dashboardPage;
  }
  getCartPage() {
    return this.cartPage;
  }
  getCheckoutPage() {
    return this.checkoutPage;
  }
  getOrderReviewPage() {
    return this.orderReviewPage;
  }
}

export default POManager;
