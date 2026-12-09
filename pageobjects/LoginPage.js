class LoginPage {
  constructor(page) {
    this.page = page;
    this.email = page.locator("#userEmail");
    this.password = page.locator("#userPassword");
    this.signInBtn = page.locator("#login");
  }
  async goTo() {
    await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  }
  async validLogin(userName, password) {
    await this.email.fill(userName);
    await this.password.fill(password);
    await this.signInBtn.click();
    await this.page.locator(".card-body b").last().waitFor();
  }
}

export default LoginPage;
