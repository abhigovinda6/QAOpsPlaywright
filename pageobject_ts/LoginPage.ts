import { expect, type Locator, type Page } from "@playwright/test";

class LoginPage {
  page: Page;
  email: Locator;
  password: Locator;
  signInBtn: Locator;
  constructor(page: Page) {
    this.page = page;
    this.email = page.locator("#userEmail");
    this.password = page.locator("#userPassword");
    this.signInBtn = page.locator("#login");
  }
  async goTo() {
    await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  }
  async validLogin(userName: string, password: string) {
    await this.email.fill(userName);
    await this.password.fill(password);
    await this.signInBtn.click();
    await this.page.locator(".card-body b").last().waitFor();
  }
}

export default LoginPage;
