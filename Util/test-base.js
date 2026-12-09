import { test } from "@playwright/test";

export const testBase = test.extend({
  testDataForOrder: {
    emailId: "sam.smith54@example.com",
    assignedPassword: "Password123!",
    expectedProduct: "iphone 13 pro",
    code: "Ind",
    country: "India",
  },
});
