import { expect, test, request } from "@playwright/test";
const BASE_URL = "https://eventhub.rahulshettyacademy.com";
const API_URL = "https://api.eventhub.rahulshettyacademy.com/api";
const GMAIL_USER = {
  email: "abkjay@gmail.com",
  password: "Welcome@123",
};
const ZOHO_USER = {
  email: "testingudemyrahulshetty@zohomail.in",
  password: "Welcome@123",
};

async function login(page, user) {
  await page.goto(`${BASE_URL}/login`);
  await page.getByRole("textbox", { name: "Email" }).fill(user.email);
  await page.getByRole("textbox", { name: "Password" }).fill(user.password);
  await page.getByRole("button", { name: "Sign In" }).click();
  await expect(page.getByRole("link", { name: "Browse Events →" })).toBeVisible();
}

test("Verify user can login with gmail and not with zoho", async ({ page, request }) => {
  const loginResponse = await request.post(`${API_URL}/auth/login`, {
    data: GMAIL_USER,
  });
  expect(loginResponse.ok(), await loginResponse.text()).toBeTruthy();
  const tokenResponse = await loginResponse.json();
  const token = tokenResponse.token;
  const eventResponse = await request.get(`${API_URL}/events`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  expect(eventResponse.ok(), await eventResponse.text()).toBeTruthy();
  const events = await eventResponse.json();
  const availableEvent = events.data.find((event) => event.availableSeats > 0);
  expect(availableEvent, "Expected at least one bookable event").toBeTruthy();

  const bookingResponse = await request.post(`${API_URL}/bookings`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    data: {
      eventId: availableEvent.id,
      customerName: "Sachin Tendulkar",
      customerEmail: "sachin@gmail.com",
      customerPhone: "+91-9876543210",
      quantity: 1,
    },
  });
  expect(bookingResponse.ok(), await bookingResponse.text()).toBeTruthy();
  const bookingResponseJson = await bookingResponse.json();
  const gmailBookingId = bookingResponseJson.data.id;
  await login(page, ZOHO_USER);
  await page.goto(`${BASE_URL}/bookings/${gmailBookingId}`);
  await expect(page.getByText("Access Denied")).toBeVisible();
  await expect(page.getByText("You are not authorized to view this booking")).toBeVisible();
});
