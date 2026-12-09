import { expect } from "@playwright/test";

class OrderReviewPage {
  constructor(page) {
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

  async verifyOrderDetails(orderID, emailId, expectedProduct) {
    await this.page.locator("tbody").waitFor();
    for (let i = 0; i < (await this.tableRows.count()); i++) {
      const orderDetails = await this.tableRows.nth(i).locator("th").textContent();
      console.log(orderDetails);
      if (orderID.includes(orderDetails)) {
        await this.tableRows.nth(i).locator("text=View").click();
        break;
      }
    }
    const orderDetailsId = await this.orderDetailsID.textContent();
    console.log("Order summary", orderDetailsId);
    expect(orderID.includes(orderDetailsId)).toBeTruthy();
    await expect(this.deliveryAddress).toHaveText(emailId);
    await expect(this.productTitle).toHaveText(expectedProduct);
  }
}

export default OrderReviewPage;
