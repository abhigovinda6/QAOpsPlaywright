import { expect } from "@playwright/test";
import { customTest2 } from "../Util/fixture.spec";

customTest2(
  "@web Test Case 6: Create an event and verify it is created successfully",
  async ({ authenticatedPage, createEvent }) => {
    await authenticatedPage.goto("https://eventhub.rahulshettyacademy.com/");
    await expect(authenticatedPage.getByRole("link", { name: "Browse Events →" })).toBeVisible();
    await authenticatedPage.locator("#nav-events").click();
    await expect(authenticatedPage.getByText(createEvent)).toBeVisible();
  },
);
