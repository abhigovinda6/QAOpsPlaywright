import { test, expect } from "@playwright/test";
import { login } from "../Util/randomEmailGenerator";
import { formatDate, getFutureDate, formatDateTimeLocal } from "../Util/dateHelpers";
const BASE_URL = "https://eventhub.rahulshettyacademy.com";
test("@web Single ticket booking is eligible for refund", async ({ page }) => {
  let seatsBeforeBooking = 0;
  await page.goto(`${BASE_URL}/login`);
  await login(page);
  await page.locator("#nav-events").click();
  await page.getByRole("link", { name: "Book Now", exact: true }).first().click();
  await expect(page.locator("#ticket-count")).toHaveText("1");
  await page.getByLabel("Full Name").fill("John Smith");
  await page.getByLabel("Email").fill("john.smith@gmail.com");
  await page.getByPlaceholder("+91 98765 43210").fill("+91 7687687666");
  await page.locator("button.confirm-booking-btn").click();
  await page.getByText("View My Bookings").click();
  await page.getByText("My Bookings").first().waitFor();
  await expect(page).toHaveURL(`${BASE_URL}/bookings`);
  await page.locator("[href*=bookings] button").first().click();
  await expect(page.getByText("Booking Information")).toBeVisible();
  let bookingRef = (await page.locator("span.font-mono.font-bold").textContent()).trim();
  let eventTitle = (await page.locator("h1").textContent()).trim();
  await expect(bookingRef.charAt(0)).toBe(eventTitle.charAt(0));
  await page.locator("#check-refund-btn").click();
  await expect(page.locator("#refund-spinner")).toBeVisible();
  await expect(page.locator("#refund-spinner")).toBeHidden({ timeout: 6000 });
  await expect(page.locator("#refund-result")).toBeVisible();
  await expect(page.locator("#refund-result")).toContainText("Eligible for refund");
  await expect(page.locator("#refund-result")).toContainText(
    "Single-ticket bookings qualify for a full refund",
  );
});

test("Group ticket booking is NOT eligible for refund", async ({ page }) => {
  await page.goto(`${BASE_URL}/login`);
  await login(page);
  await page.locator("#nav-events").click();
  await page.getByRole("link", { name: "Book Now", exact: true }).first().click();
  await expect(page.locator("#ticket-count")).toHaveText("1");
  await page.locator('button:has-text("+")').click();
  await page.locator('button:has-text("+")').click();
  await expect(page.locator("#ticket-count")).toHaveText("3");
  await page.getByLabel("Full Name").fill("John Cena");
  await page.getByLabel("Email").fill("john.smith@gmail.com");
  await page.getByPlaceholder("+91 98765 43210").fill("+91 7687687666");
  await page.locator("button.confirm-booking-btn").click();
  await page.getByText("View My Bookings").click();
  await page.getByText("My Bookings").first().waitFor();
  await expect(page).toHaveURL(`${BASE_URL}/bookings`);
  await page.locator("[href*=bookings] button").first().waitFor();
  await page.reload();
  await page.locator("[href*=bookings] button").first().click();
  await expect(page.getByText("Booking Information")).toBeVisible();
  let groupBookingRef = (await page.locator("span.font-mono.font-bold").textContent()).trim();
  let eventGroupTitle = (await page.locator("h1").textContent()).trim();
  await expect(groupBookingRef.charAt(0)).toBe(eventGroupTitle.charAt(0));
  await page.locator("#check-refund-btn").click();
  await expect(page.locator("#refund-spinner")).toBeVisible();
  await expect(page.locator("#refund-spinner")).toBeHidden({ timeout: 7000 });
  await expect(page.locator("#refund-result")).toBeVisible();
  await expect(page.locator("#refund-result")).toContainText("Not eligible for refund");
  await expect(page.locator("#refund-result")).toContainText(
    "Group bookings (3 tickets) are non-refundable",
  );
});
