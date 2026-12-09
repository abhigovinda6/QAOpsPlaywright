import { Given, When, Then } from "@cucumber/cucumber";
import { chromium, expect } from "@playwright/test";
import POManager from "../../pageobjects/POManager.js";

Given("login to application with {string} and {string}", async function (username, password) {
  await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  console.log(await this.page.title());
  await this.page.locator("#username").fill(username);
  await this.page.locator('input[type="password"]').fill(password);
  await this.page.locator("#signInBtn").click();
});

Then("verify error message is displayed", async function () {
  // Write code here that turns the phrase above into concrete actions
  await expect(this.page.locator('[style*="block"]')).toContainText("Incorrect");
});
