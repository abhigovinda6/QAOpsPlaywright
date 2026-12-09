# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Assignment6.spec.js >> @web Test Case 6: Create an event and verify it is created successfully
- Location: tests/Assignment6.spec.js:4:1

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - navigation [ref=e2]:
    - generic [ref=e4]:
      - link "EventHub" [ref=e5] [cursor=pointer]:
        - /url: /
      - generic [ref=e10]:
        - link "Home" [ref=e11] [cursor=pointer]:
          - /url: /
        - link "Events" [ref=e12] [cursor=pointer]:
          - /url: /events
        - link "My Bookings" [ref=e13] [cursor=pointer]:
          - /url: /bookings
        - link "API Docs" [ref=e14] [cursor=pointer]:
          - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
        - button "Admin" [ref=e16] [cursor=pointer]
        - generic [ref=e19]:
          - generic "abkjay@gmail.com" [ref=e20]
          - button "Logout" [ref=e21] [cursor=pointer]
  - main [ref=e22]:
    - generic [ref=e23]:
      - generic [ref=e26]:
        - heading "Discover & Book Amazing Events" [level=1] [ref=e27]: Discover & BookAmazing Events
        - paragraph [ref=e28]: From tech conferences to live concerts, sports events to cultural festivals — find experiences that inspire you.
        - generic [ref=e29]:
          - link "Browse Events →" [ref=e30] [cursor=pointer]:
            - /url: /events
          - link [ref=e32] [cursor=pointer]:
            - /url: /bookings
            - button "My Bookings" [ref=e33]
      - generic [ref=e34]:
        - generic [ref=e35]:
          - generic [ref=e36]:
            - heading "Featured Events" [level=2] [ref=e37]
            - paragraph [ref=e38]: Hand-picked upcoming events just for you
          - link "View all →" [ref=e39] [cursor=pointer]:
            - /url: /events
        - generic [ref=e40]:
          - article [ref=e41]:
            - generic [ref=e42]:
              - img "Dilli Diwali Mela" [ref=e43]
              - generic [ref=e44]: Festival
              - generic [ref=e46]: Featured
              - generic [ref=e47]: SOLD OUT
            - generic [ref=e49]:
              - link [ref=e50] [cursor=pointer]:
                - /url: /events/285
                - heading "Dilli Diwali Mela" [level=3] [ref=e51]
              - generic [ref=e52]:
                - generic [ref=e53]: Tue, 20 Oct
                - generic [ref=e57]: Pragati Maidan Exhibition Grounds, Delhi
              - generic [ref=e61]:
                - generic [ref=e62]:
                  - paragraph [ref=e63]: $300
                  - text: SOLD OUT
                - link "Sold Out" [disabled]:
                  - /url: /events/285
          - article [ref=e64]:
            - generic [ref=e65]:
              - img "Hollywood Monsoon Night — Los Angeles" [ref=e66]
              - generic [ref=e67]: Concert
              - generic [ref=e69]: Featured
            - generic [ref=e70]:
              - link [ref=e71] [cursor=pointer]:
                - /url: /events/284
                - heading "Hollywood Monsoon Night — Los Angeles" [level=3] [ref=e72]
              - generic [ref=e73]:
                - generic [ref=e74]: Sun, 12 Jul
                - generic [ref=e78]: Dome, NSCI SVP Stadium, Worli, Los Angeles
              - generic [ref=e82]:
                - generic [ref=e83]:
                  - paragraph [ref=e84]: $2,500
                  - generic [ref=e85]: 1384 seats available
                - link "Book Now" [ref=e86] [cursor=pointer]:
                  - /url: /events/284
          - article [ref=e87]:
            - generic [ref=e88]:
              - img "World Tech Summit" [ref=e89]
              - generic [ref=e90]: Conference
              - generic [ref=e92]: Featured
            - generic [ref=e93]:
              - link [ref=e94] [cursor=pointer]:
                - /url: /events/283
                - heading "World Tech Summit" [level=3] [ref=e95]
              - generic [ref=e96]:
                - generic [ref=e97]: Sat, 18 Apr
                - generic [ref=e101]: Hyderabad, Hitech city, Hyderabad
              - generic [ref=e105]:
                - generic [ref=e106]:
                  - paragraph [ref=e107]: $1,500
                  - generic [ref=e108]: 8 seats left!
                - link "Book Now" [ref=e109] [cursor=pointer]:
                  - /url: /events/283
          - article [ref=e110]:
            - generic [ref=e111]: Sports
            - generic [ref=e117]:
              - link [ref=e118] [cursor=pointer]:
                - /url: /events/76821
                - heading "Test1795612745557automationevent" [level=3] [ref=e119]
              - generic [ref=e120]:
                - generic [ref=e121]: Mon, 28 Dec
                - generic [ref=e125]: ABC Sports Stadium, Chennai 123456, Chennai
              - generic [ref=e129]:
                - generic [ref=e130]:
                  - paragraph [ref=e131]: $100
                  - generic [ref=e132]: 50 seats available
                - link "Book Now" [ref=e133] [cursor=pointer]:
                  - /url: /events/76821
          - article [ref=e134]:
            - generic [ref=e135]: Sports
            - generic [ref=e141]:
              - link [ref=e142] [cursor=pointer]:
                - /url: /events/66408
                - heading "Test1795528288596automationevent" [level=3] [ref=e143]
              - generic [ref=e144]:
                - generic [ref=e145]: Sun, 27 Dec
                - generic [ref=e149]: ABC Sports Stadium, Chennai 123456, Chennai
              - generic [ref=e153]:
                - generic [ref=e154]:
                  - paragraph [ref=e155]: $100
                  - generic [ref=e156]: 50 seats available
                - link "Book Now" [ref=e157] [cursor=pointer]:
                  - /url: /events/66408
          - article [ref=e158]:
            - generic [ref=e159]: Conference
            - generic [ref=e165]:
              - link [ref=e166] [cursor=pointer]:
                - /url: /events/39886
                - heading "Tech Summit 2026" [level=3] [ref=e167]
              - generic [ref=e168]:
                - generic [ref=e169]: Sun, 22 Nov
                - generic [ref=e173]: ITC, Bengaluru
              - generic [ref=e177]:
                - generic [ref=e178]:
                  - paragraph [ref=e179]: $12
                  - generic [ref=e180]: 200 seats available
                - link "Book Now" [ref=e181] [cursor=pointer]:
                  - /url: /events/39886
      - generic [ref=e183]:
        - heading "Ready to experience something new?" [level=2] [ref=e184]
        - paragraph [ref=e185]: Browse thousands of events across India. Book tickets in seconds.
        - link [ref=e186] [cursor=pointer]:
          - /url: /events
          - button "Explore All Events" [ref=e187]
  - contentinfo [ref=e188]:
    - generic [ref=e189]:
      - generic [ref=e190]:
        - generic [ref=e191]:
          - heading "Rahul Shetty Academy" [level=3] [ref=e192]
          - paragraph [ref=e193]: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
        - generic [ref=e194]:
          - heading "Popular Courses" [level=3] [ref=e195]
          - list [ref=e196]:
            - listitem [ref=e197]:
              - link "Selenium WebDriver with Java" [ref=e198] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e199]:
              - link "Playwright with JavaScript" [ref=e200] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e201]:
              - link "RestAssured API Testing" [ref=e202] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e203]:
              - link "Cypress End-to-End Testing" [ref=e204] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e205]:
              - link "Appium Mobile Testing" [ref=e206] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
        - generic [ref=e207]:
          - heading "QA Job Hiring Platform" [level=3] [ref=e208]
          - paragraph [ref=e209]: Get hired faster — take skill assessments trusted by top QA employers worldwide.
          - link "techsmarthire.com →" [ref=e210] [cursor=pointer]:
            - /url: https://techsmarthire.com
        - generic [ref=e211]:
          - heading "EventHub Practice App" [level=3] [ref=e212]
          - list [ref=e213]:
            - listitem [ref=e214]:
              - link "Browse Events" [ref=e215] [cursor=pointer]:
                - /url: /events
            - listitem [ref=e216]:
              - link "My Bookings" [ref=e217] [cursor=pointer]:
                - /url: /bookings
            - listitem [ref=e218]:
              - link "Manage Events" [ref=e219] [cursor=pointer]:
                - /url: /admin/events
            - listitem [ref=e220]:
              - link "API Documentation" [ref=e221] [cursor=pointer]:
                - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
      - generic [ref=e222]:
        - paragraph [ref=e223]: © 2026 Rahul Shetty Academy. All rights reserved.
        - generic [ref=e224]:
          - link "rahulshettyacademy.com →" [ref=e225] [cursor=pointer]:
            - /url: https://rahulshettyacademy.com
          - link "techsmarthire.com →" [ref=e226] [cursor=pointer]:
            - /url: https://techsmarthire.com
  - alert [ref=e227]
```

# Test source

```ts
  1  | import { request, test, expect } from "@playwright/test";
  2  | import { ApiUtils } from "./ApiUtils";
  3  | const API_URL = "https://api.eventhub.rahulshettyacademy.com/api";
  4  | const GMAIL_USER = {
  5  |   email: "abkjay@gmail.com",
  6  |   password: "Welcome@123",
  7  | };
  8  | 
  9  | const payLoad = { userEmail: "sam.smith54@example.com", userPassword: "Password123!" };
  10 | const orderPayload = {
  11 |   orders: [{ country: "Canada", productOrderedId: "6960eac0c941646b7a8b3e68" }],
  12 | };
  13 | 
  14 | export const customTest = test.extend({
  15 |   authenticatedPage: async ({ browser }, use) => {
  16 |     const emailId = "sam.smith54@example.com";
  17 |     const context = await browser.newContext();
  18 |     const page = await context.newPage();
  19 |     const email = page.locator("#userEmail");
  20 |     const password = page.locator("#userPassword");
  21 |     const signInBtn = page.locator("#login");
  22 |     await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  23 |     await email.fill(emailId);
  24 |     await password.fill("Password123!");
  25 |     await signInBtn.click();
  26 |     await page.waitForLoadState("networkidle");
  27 |     await use(page);
  28 |     await page.close();
  29 |   },
  30 | 
  31 |   createOrder: async ({}, use) => {
  32 |     const apiContext = await request.newContext();
  33 |     const apiUtils = new ApiUtils(apiContext, payLoad);
  34 |     const response = await apiUtils.createOrder(orderPayload);
  35 |     await use(response);
  36 |     await apiContext.dispose();
  37 |   },
  38 | 
  39 |   testDataOrders: {
  40 |     productName: "Adidas original",
  41 |   },
  42 | });
  43 | 
  44 | export const customTest2 = test.extend({
  45 |   authenticatedPage: async ({ browser }, use) => {
  46 |     const context = await browser.newContext();
  47 |     const page = await context.newPage();
  48 |     const BASE_URL = "https://eventhub.rahulshettyacademy.com";
  49 |     await page.goto(`${BASE_URL}/login`);
  50 |     await page.getByRole("textbox", { name: "Email" }).fill("abkjay@gmail.com");
  51 |     await page.getByRole("textbox", { name: "Password" }).fill("Welcome@123");
  52 |     await page.getByRole("button", { name: "Sign In" }).click();
  53 |     await page.waitForLoadState("networkidle");
  54 |     await use(page);
  55 |   },
  56 | 
  57 |   createEvent: async ({ request }, use) => {
  58 |     const loginResponse = await request.post(`${API_URL}/auth/login`, {
  59 |       data: GMAIL_USER,
  60 |     });
  61 |     expect(loginResponse.ok()).toBeTruthy();
  62 |     const tokenResponse = await loginResponse.json();
  63 |     const token = tokenResponse.token;
  64 |     const eventsResponse = await request.post(`${API_URL}/events`, {
  65 |       headers: {
  66 |         Authorization: `Bearer ${token}`,
  67 |       },
  68 |       data: {
  69 |         title: "Tech Summit 2026",
  70 |         description: "A premier technology conference.",
  71 |         category: "Conference",
  72 |         venue: "ITC",
  73 |         city: "Bengaluru",
  74 |         eventDate: "2026-11-22T14:17:00.000Z",
  75 |         price: 12,
  76 |         totalSeats: 200,
  77 |       },
  78 |     });
> 79 |     expect(eventsResponse.ok()).toBeTruthy();
     |                                 ^ Error: expect(received).toBeTruthy()
  80 |     const eventResponseJson = await eventsResponse.json();
  81 |     const eventTitle = eventResponseJson.data.title;
  82 |     await use(eventTitle);
  83 |   },
  84 | });
  85 | 
```