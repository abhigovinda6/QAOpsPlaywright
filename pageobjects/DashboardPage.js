class DashboardPage {
  constructor(page) {
    this.page = page;
    this.products = this.page.locator(".card-body");
    this.productTitles = this.page.locator(".card-body b");
    this.cartLink = this.page.locator('[routerlink*="cart"]');
  }

  async searchAndAddProductToCart(productName) {
    console.log(`Card body text: ${await this.productTitles.allTextContents()}`);
    const productCount = await this.products.count();
    for (let i = 0; i < productCount; i++) {
      if ((await this.products.nth(i).locator("b").textContent()) == productName) {
        await this.products.nth(i).locator("text= Add To Cart").click();
        break;
      }
    }
  }

  async navigateToCart() {
    await this.cartLink.click();
    await this.page.locator("div.cart li").last().waitFor();
  }
}

export default DashboardPage;
