import { request, test, expect } from "@playwright/test";
import { ApiUtils } from "./ApiUtils";
const API_URL = "https://api.eventhub.rahulshettyacademy.com/api";
const GMAIL_USER = {
  email: "abkjay@gmail.com",
  password: "Welcome@123",
};

const payLoad = { userEmail: "sam.smith54@example.com", userPassword: "Password123!" };
const orderPayload = {
  orders: [{ country: "Canada", productOrderedId: "6960eac0c941646b7a8b3e68" }],
};

export const customTest = test.extend({
  authenticatedPage: async ({ browser }, use) => {
    const emailId = "sam.smith54@example.com";
    const context = await browser.newContext();
    const page = await context.newPage();
    const email = page.locator("#userEmail");
    const password = page.locator("#userPassword");
    const signInBtn = page.locator("#login");
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await email.fill(emailId);
    await password.fill("Password123!");
    await signInBtn.click();
    await page.waitForLoadState("networkidle");
    await use(page);
    await page.close();
  },

  createOrder: async ({}, use) => {
    const apiContext = await request.newContext();
    const apiUtils = new ApiUtils(apiContext, payLoad);
    const response = await apiUtils.createOrder(orderPayload);
    await use(response);
    await apiContext.dispose();
  },

  testDataOrders: {
    productName: "Adidas original",
  },
});

export const customTest2 = test.extend({
  authenticatedPage: async ({ browser }, use) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const BASE_URL = "https://eventhub.rahulshettyacademy.com";
    await page.goto(`${BASE_URL}/login`);
    await page.getByRole("textbox", { name: "Email" }).fill("abkjay@gmail.com");
    await page.getByRole("textbox", { name: "Password" }).fill("Welcome@123");
    await page.getByRole("button", { name: "Sign In" }).click();
    await expect(
      page.getByRole("link", { name: "Browse Events →" }),
    ).toBeVisible();
    await use(page);
    await context.close();
  },

  createEvent: async ({ request }, use) => {
    const loginResponse = await request.post(`${API_URL}/auth/login`, {
      data: GMAIL_USER,
    });
    expect(loginResponse.ok(), await loginResponse.text()).toBeTruthy();
    const tokenResponse = await loginResponse.json();
    const token = tokenResponse.token;
    const eventsResponse = await request.post(`${API_URL}/events`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data: {
        title: `Tech Summit ${Date.now()}`,
        description: "A premier technology conference.",
        category: "Conference",
        venue: "ITC",
        city: "Bengaluru",
        eventDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        price: 12,
        totalSeats: 200,
      },
    });
    expect(eventsResponse.ok(), await eventsResponse.text()).toBeTruthy();
    const eventResponseJson = await eventsResponse.json();
    const eventTitle = eventResponseJson.data.title;
    await use(eventTitle);
  },
});
