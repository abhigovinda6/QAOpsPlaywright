import { expect, type Page, type Locator } from "@playwright/test";

class CheckoutPage {
  page: Page;
  cardDetails: Locator;
  selectMonth: Locator;
  selectYear: Locator;
  cvvCode: Locator;
  nameOnCard: Locator;
  couponCode: Locator;
  applyCouponBtn: Locator;
  couponApplied: Locator;
  countryInput: Locator;
  dropDown: Locator;
  placeOrderBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cardDetails = page.locator('input[value="4542 9931 9292 2293"]');
    this.selectMonth = page.locator("select.ddl").first();
    this.selectYear = page.locator("select.ddl").last();
    this.cvvCode = page.locator('div:has-text("CVV Code ") + input');
    this.nameOnCard = page.locator('div:has-text("Name on Card ") + input');
    this.couponCode = page.locator('[name="coupon"]');
    this.applyCouponBtn = page.locator("button[type='submit']");
    this.couponApplied = page.locator('p:has-text("* Coupon Applied")');
    this.countryInput = page.locator('[placeholder*="Country"]');
    this.dropDown = page.locator(".ta-results");
    this.placeOrderBtn = page.locator(".action__submit");
  }

  async fillCardDetails(
    cardNumber: string,
    month: string,
    year: string,
    cvvCode: string,
    nameOnCard: string,
  ) {
    await this.cardDetails.fill(cardNumber);
    await this.selectMonth.selectOption(month);
    await this.selectYear.selectOption(year);
    await this.cvvCode.fill(cvvCode);
    await this.nameOnCard.fill(nameOnCard);
  }

  async applyCoupon(couponCode: string) {
    await this.couponCode.fill(couponCode);
    await this.applyCouponBtn.click();
  }

  async verifyCouponApplied() {
    await this.couponApplied.waitFor();
    const isVisible = await this.couponApplied.isVisible();
    expect(isVisible).toBeTruthy();
  }

  async verifyPlaceHolderEmail(email: string) {
    const placeHolderEmail = await this.page.locator('[class*="name"] input').first().inputValue();
    await expect(this.page.locator('.user__name [type="text"]').first()).toHaveText(email);
    expect(placeHolderEmail).toContain(email);
  }

  async enterShippingCountry(code: string, countryName: string) {
    await this.countryInput.pressSequentially(code, { delay: 150 });
    await this.dropDown.waitFor();
    const countButtons = await this.dropDown.locator("button").count();
    for (let i = 0; i < countButtons; i++) {
      let countryText: string | null = await this.dropDown.locator("button").nth(i).textContent();
      console.log(`Country text: ${countryText}`);
      if (countryText?.trim() === countryName) {
        await this.dropDown.locator("button").nth(i).click();
        break;
      }
    }
  }

  async navigatetoOrderSummary() {
    await this.placeOrderBtn.click();
  }
}

export default CheckoutPage;
