import { expect, type Page, type Locator } from "@playwright/test";

class OrderReviewPage {
  page: Page;
  orderID: Locator;
  myOrdersLink: Locator;
  tableRows: Locator;
  orderDetailsID: Locator;
  deliveryAddress: Locator;
  productTitle: Locator;

  constructor(page: Page) {
    this.page = page;
    this.orderID = page.locator(".em-spacer-1 .ng-star-inserted").nth(0);
    this.myOrdersLink = page.locator('button[routerlink*="myorders"]');
    this.tableRows = page.locator("tbody tr");
    this.orderDetailsID = page.locator(".col-text");
    this.deliveryAddress = page.locator('div:has-text("DELIVERY ADDRESS") + p').first();
    this.productTitle = page.locator(".artwork-card-info .title");
  }

  async getOrderID() {
    await expect(this.page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    return await this.orderID.textContent();
  }

  async clickMyOrdersLink() {
    await this.myOrdersLink.click();
  }

  async verifyOrderDetails(orderID: string, emailId: string, expectedProduct: string) {
    await this.page.locator("tbody").waitFor();
    for (let i = 0; i < (await this.tableRows.count()); i++) {
      const orderDetails: string | null = await this.tableRows.nth(i).locator("th").textContent();
      console.log(orderDetails);
      if (orderDetails && orderID.includes(orderDetails)) {
        await this.tableRows.nth(i).locator("text=View").click();
        break;
      }
    }
    const orderDetailsId: string | null = await this.orderDetailsID.textContent();
    console.log("Order summary", orderDetailsId);
    expect(orderID.includes(orderDetailsId!)).toBeTruthy();
    await expect(this.deliveryAddress).toHaveText(emailId);
    await expect(this.productTitle).toHaveText(expectedProduct);
  }
}

export default OrderReviewPage;
