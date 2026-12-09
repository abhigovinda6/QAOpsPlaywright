import { test as baseTest } from "@playwright/test";
interface TestFixtures {
  testDataForOrder: {
    emailId: string;
    assignedPassword: string;
    expectedProduct: string;
    code: string;
    country: string;
  };
}

export const testBase = baseTest.extend<TestFixtures>({
  testDataForOrder: {
    emailId: "sam.smith54@example.com",
    assignedPassword: "Password123!",
    expectedProduct: "iphone 13 pro",
    code: "Ind",
    country: "India",
  },
});
