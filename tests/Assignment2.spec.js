import { test, expect } from "@playwright/test";
import { login } from "../Util/randomEmailGenerator";
import { formatDate, getFutureDate, formatDateTimeLocal } from "../Util/dateHelpers";

test("Event booking test", async ({ page }) => {
  let seatsBeforeBooking = 0;
  await page.goto("https://eventhub.rahulshettyacademy.com/login");
  await login(page);
  await expect(page.getByRole("link", { name: "Browse Events →" })).toBeVisible();
  await page.getByRole("button", { name: "Admin" }).click();
  await page.locator('[href*="/admin/events"]').nth(0).click();
  const eventTitle = `Test${Date.now()}automationevent`;
  await page.locator("#event-title-input").fill(eventTitle);
  await page.getByPlaceholder("Describe the event…").fill("Test event description");
  let dropDown = page.locator("#category");
  await dropDown.selectOption("Sports");
  await page.getByLabel("City").fill("Chennai");
  await page.getByLabel("Venue").fill("ABC Sports Stadium, Chennai 123456");
  let eventDateTime = page.getByLabel("Event Date & Time");
  const dateValue = formatDateTimeLocal(
    getFutureDate({ months: 1, days: 2, hours: 10, minutes: 0 }),
  );
  eventDateTime.fill(dateValue);
  await expect(eventDateTime).toHaveValue(dateValue);
  await page.getByLabel("Price ($)").fill("100");
  await page.getByLabel("Total Seats").fill("50");
  await page.locator("button#add-event-btn").click();
  await expect(page.getByText("Event created!")).toBeVisible();
  await page.locator("#nav-events").click();
  await expect(page.locator('h1:has-text("Upcoming Events")')).toBeVisible();
  let eventCards = page.locator("#event-card");
  for (let i = 0; i < (await eventCards.count()); i++) {
    if ((await eventCards.nth(i).locator("h3").textContent()) === "World Tech Summit") {
      await expect(eventCards.nth(i).locator("h3")).toBeVisible({
        timeout: 5000,
      });
      const seatsText = await eventCards.nth(i).locator("p + span").textContent();
      console.log(seatsText);
      seatsBeforeBooking = parseInt(seatsText.split(" ")[0].trim(), 10);
      break;
    }
  }
  console.log(seatsBeforeBooking);
});
