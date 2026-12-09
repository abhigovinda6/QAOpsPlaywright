import { expect } from "@playwright/test";

class CartPage {
  constructor(page) {
    this.page = page;
    this.checkoutBtn = page.locator("text=Checkout");
  }

  async verifyProductDisplayedOnCartPage(productName) {
    const isVisible = await this.page.locator(`h3:has-text("${productName}")`).isVisible();
    console.log(isVisible);
    expect(isVisible).toBeTruthy();
  }

  async navigateToCheckout() {
    await this.checkoutBtn.click();
  }
}

export default CartPage;
