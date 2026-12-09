import { test, expect } from "@playwright/test";

export function generateReadableEmail() {
  const firstNames = ["alex", "jordan", "taylor", "morgan", "sam", "jamie"];
  const lastNames = [
    "smith",
    "jones",
    "miller",
    "davis",
    "garcia",
    "rodriguez",
  ];
  const domains = ["gmail.com", "yahoo.com", "outlook.com", "example.com"];

  // Pick random elements
  const first = firstNames[Math.floor(Math.random() * firstNames.length)];
  const last = lastNames[Math.floor(Math.random() * lastNames.length)];
  const domain = domains[Math.floor(Math.random() * domains.length)];

  // Add a random 2-digit number to ensure extra uniqueness
  const randomNumber = Math.floor(Math.random() * 90) + 10;

  return `${first}.${last}${randomNumber}@${domain}`;
}

export async function login(page) {
  await page.getByRole("textbox", { name: "Email" }).fill("abkjay@gmail.com");
  await page.getByRole("textbox", { name: "Password" }).fill("Welcome@123");
  await page.getByRole("button", { name: "Sign In" }).click();
  await expect(
    page.getByRole("link", { name: "Browse Events →" }),
  ).toBeVisible();
}
