import { expect, type Page, type Locator } from "@playwright/test";

class CartPage {
  page: Page;
  checkoutBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutBtn = page.locator("text=Checkout");
  }

  async verifyProductDisplayedOnCartPage(productName: string) {
    const isVisible = await this.page.locator(`h3:has-text("${productName}")`).isVisible();
    console.log(isVisible);
    expect(isVisible).toBeTruthy();
  }

  async navigateToCheckout() {
    await this.checkoutBtn.click();
  }
}

export default CartPage;
