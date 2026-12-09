# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Assignment3.spec.js >> @web Single ticket booking is eligible for refund
- Location: tests/Assignment3.spec.js:5:1

# Error details

```
TimeoutError: locator.click: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('#event-card').first().locator('#book-now-btn')
    - locator resolved to <a id="book-now-btn" href="/events/285" aria-disabled="true" data-testid="book-now-btn" class="↵              px-4 py-2 rounded-lg text-sm font-semibold transition-colors↵              bg-gray-100 text-gray-400 pointer-events-none↵            ">Sold Out</a>
  - attempting click action
    - waiting for element to be visible, enabled and stable
    - element is not stable
  - retrying click action
    - waiting for element to be visible, enabled and stable
  - element was detached from the DOM, retrying
    - locator resolved to <a id="book-now-btn" href="/events/285" aria-disabled="true" data-testid="book-now-btn" class="↵              px-4 py-2 rounded-lg text-sm font-semibold transition-colors↵              bg-gray-100 text-gray-400 pointer-events-none↵            ">Sold Out</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
      - waiting 100ms
    19 × waiting for element to be visible, enabled and stable
       - element is not enabled
     - retrying click action
       - waiting 500ms

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - navigation [ref=e2]:
    - generic [ref=e4]:
      - link "EventHub" [ref=e5] [cursor=pointer]:
        - /url: /
      - generic [ref=e10]:
        - link "Home" [ref=e11] [cursor=pointer]:
          - /url: /
        - link "Events" [active] [ref=e12] [cursor=pointer]:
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
      - generic [ref=e24]:
        - heading "Upcoming Events" [level=1] [ref=e25]
        - paragraph [ref=e26]: Find your next unforgettable experience
      - generic [ref=e28]:
        - textbox "Search events, venues…" [ref=e30]
        - combobox [ref=e32] [cursor=pointer]:
          - option "All Categories" [selected]
          - option "🎙 Conference"
          - option "🎵 Concert"
          - option "⚽ Sports"
          - option "🛠 Workshop"
          - option "🎉 Festival"
        - combobox [ref=e34] [cursor=pointer]:
          - option "All Cities" [selected]
          - option "Mumbai"
          - option "Bangalore"
          - option "Delhi"
          - option "Hyderabad"
          - option "Chennai"
          - option "Pune"
      - generic [ref=e38]:
        - text: Your sandbox holds up to
        - strong [ref=e39]: 9 bookings
        - text: and you can create up to
        - strong [ref=e40]: 6 custom events
        - text: . When either limit is reached, the oldest entry is automatically replaced.
      - generic [ref=e41]:
        - article [ref=e42]:
          - generic [ref=e43]:
            - img "Dilli Diwali Mela" [ref=e44]
            - generic [ref=e45]: Festival
            - generic [ref=e47]: Featured
            - generic [ref=e48]: SOLD OUT
          - generic [ref=e50]:
            - link [ref=e51] [cursor=pointer]:
              - /url: /events/285
              - heading "Dilli Diwali Mela" [level=3] [ref=e52]
            - generic [ref=e53]:
              - generic [ref=e54]: Tue, 20 Oct
              - generic [ref=e58]: Pragati Maidan Exhibition Grounds, Delhi
            - generic [ref=e62]:
              - generic [ref=e63]:
                - paragraph [ref=e64]: $300
                - text: SOLD OUT
              - link "Sold Out" [disabled]:
                - /url: /events/285
        - article [ref=e65]:
          - generic [ref=e66]:
            - img "Hollywood Monsoon Night — Los Angeles" [ref=e67]
            - generic [ref=e68]: Concert
            - generic [ref=e70]: Featured
          - generic [ref=e71]:
            - link [ref=e72] [cursor=pointer]:
              - /url: /events/284
              - heading "Hollywood Monsoon Night — Los Angeles" [level=3] [ref=e73]
            - generic [ref=e74]:
              - generic [ref=e75]: Sun, 12 Jul
              - generic [ref=e79]: Dome, NSCI SVP Stadium, Worli, Los Angeles
            - generic [ref=e83]:
              - generic [ref=e84]:
                - paragraph [ref=e85]: $2,500
                - generic [ref=e86]: 1384 seats available
              - link "Book Now" [ref=e87] [cursor=pointer]:
                - /url: /events/284
        - article [ref=e88]:
          - generic [ref=e89]:
            - img "World Tech Summit" [ref=e90]
            - generic [ref=e91]: Conference
            - generic [ref=e93]: Featured
          - generic [ref=e94]:
            - link [ref=e95] [cursor=pointer]:
              - /url: /events/283
              - heading "World Tech Summit" [level=3] [ref=e96]
            - generic [ref=e97]:
              - generic [ref=e98]: Sat, 18 Apr
              - generic [ref=e102]: Hyderabad, Hitech city, Hyderabad
            - generic [ref=e106]:
              - generic [ref=e107]:
                - paragraph [ref=e108]: $1,500
                - generic [ref=e109]: 8 seats left!
              - link "Book Now" [ref=e110] [cursor=pointer]:
                - /url: /events/283
        - article [ref=e111]:
          - generic [ref=e112]: Sports
          - generic [ref=e118]:
            - link [ref=e119] [cursor=pointer]:
              - /url: /events/76821
              - heading "Test1795612745557automationevent" [level=3] [ref=e120]
            - generic [ref=e121]:
              - generic [ref=e122]: Mon, 28 Dec
              - generic [ref=e126]: ABC Sports Stadium, Chennai 123456, Chennai
            - generic [ref=e130]:
              - generic [ref=e131]:
                - paragraph [ref=e132]: $100
                - generic [ref=e133]: 50 seats available
              - link "Book Now" [ref=e134] [cursor=pointer]:
                - /url: /events/76821
        - article [ref=e135]:
          - generic [ref=e136]: Sports
          - generic [ref=e142]:
            - link [ref=e143] [cursor=pointer]:
              - /url: /events/66408
              - heading "Test1795528288596automationevent" [level=3] [ref=e144]
            - generic [ref=e145]:
              - generic [ref=e146]: Sun, 27 Dec
              - generic [ref=e150]: ABC Sports Stadium, Chennai 123456, Chennai
            - generic [ref=e154]:
              - generic [ref=e155]:
                - paragraph [ref=e156]: $100
                - generic [ref=e157]: 50 seats available
              - link "Book Now" [ref=e158] [cursor=pointer]:
                - /url: /events/66408
        - article [ref=e159]:
          - generic [ref=e160]: Conference
          - generic [ref=e166]:
            - link [ref=e167] [cursor=pointer]:
              - /url: /events/39886
              - heading "Tech Summit 2026" [level=3] [ref=e168]
            - generic [ref=e169]:
              - generic [ref=e170]: Sun, 22 Nov
              - generic [ref=e174]: ITC, Bengaluru
            - generic [ref=e178]:
              - generic [ref=e179]:
                - paragraph [ref=e180]: $12
                - generic [ref=e181]: 200 seats available
              - link "Book Now" [ref=e182] [cursor=pointer]:
                - /url: /events/39886
        - article [ref=e183]:
          - generic [ref=e184]: Sports
          - generic [ref=e190]:
            - link [ref=e191] [cursor=pointer]:
              - /url: /events/23406
              - heading "Test1792590412877automationevent" [level=3] [ref=e192]
            - generic [ref=e193]:
              - generic [ref=e194]: Tue, 24 Nov
              - generic [ref=e198]: ABC Sports Stadium, Chennai 123456, Chennai
            - generic [ref=e202]:
              - generic [ref=e203]:
                - paragraph [ref=e204]: $100
                - generic [ref=e205]: 50 seats available
              - link "Book Now" [ref=e206] [cursor=pointer]:
                - /url: /events/23406
        - article [ref=e207]:
          - generic [ref=e208]: Sports
          - generic [ref=e214]:
            - link [ref=e215] [cursor=pointer]:
              - /url: /events/23405
              - heading "Test1792590335741automationevent" [level=3] [ref=e216]
            - generic [ref=e217]:
              - generic [ref=e218]: Tue, 24 Nov
              - generic [ref=e222]: ABC Sports Stadium, Chennai 123456, Chennai
            - generic [ref=e226]:
              - generic [ref=e227]:
                - paragraph [ref=e228]: $100
                - generic [ref=e229]: 50 seats available
              - link "Book Now" [ref=e230] [cursor=pointer]:
                - /url: /events/23405
        - article [ref=e231]:
          - generic [ref=e232]: Sports
          - generic [ref=e238]:
            - link [ref=e239] [cursor=pointer]:
              - /url: /events/23400
              - heading "Test1792590064139automationevent" [level=3] [ref=e240]
            - generic [ref=e241]:
              - generic [ref=e242]: Tue, 24 Nov
              - generic [ref=e246]: ABC Sports Stadium, Chennai 123456, Chennai
            - generic [ref=e250]:
              - generic [ref=e251]:
                - paragraph [ref=e252]: $100
                - generic [ref=e253]: 50 seats available
              - link "Book Now" [ref=e254] [cursor=pointer]:
                - /url: /events/23400
      - link [ref=e256] [cursor=pointer]:
        - /url: /admin/events
        - button "Add New Event" [ref=e257]
  - contentinfo [ref=e260]:
    - generic [ref=e261]:
      - generic [ref=e262]:
        - generic [ref=e263]:
          - heading "Rahul Shetty Academy" [level=3] [ref=e264]
          - paragraph [ref=e265]: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
        - generic [ref=e266]:
          - heading "Popular Courses" [level=3] [ref=e267]
          - list [ref=e268]:
            - listitem [ref=e269]:
              - link "Selenium WebDriver with Java" [ref=e270] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e271]:
              - link "Playwright with JavaScript" [ref=e272] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e273]:
              - link "RestAssured API Testing" [ref=e274] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e275]:
              - link "Cypress End-to-End Testing" [ref=e276] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e277]:
              - link "Appium Mobile Testing" [ref=e278] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
        - generic [ref=e279]:
          - heading "QA Job Hiring Platform" [level=3] [ref=e280]
          - paragraph [ref=e281]: Get hired faster — take skill assessments trusted by top QA employers worldwide.
          - link "techsmarthire.com →" [ref=e282] [cursor=pointer]:
            - /url: https://techsmarthire.com
        - generic [ref=e283]:
          - heading "EventHub Practice App" [level=3] [ref=e284]
          - list [ref=e285]:
            - listitem [ref=e286]:
              - link "Browse Events" [ref=e287] [cursor=pointer]:
                - /url: /events
            - listitem [ref=e288]:
              - link "My Bookings" [ref=e289] [cursor=pointer]:
                - /url: /bookings
            - listitem [ref=e290]:
              - link "Manage Events" [ref=e291] [cursor=pointer]:
                - /url: /admin/events
            - listitem [ref=e292]:
              - link "API Documentation" [ref=e293] [cursor=pointer]:
                - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
      - generic [ref=e294]:
        - paragraph [ref=e295]: © 2026 Rahul Shetty Academy. All rights reserved.
        - generic [ref=e296]:
          - link "rahulshettyacademy.com →" [ref=e297] [cursor=pointer]:
            - /url: https://rahulshettyacademy.com
          - link "techsmarthire.com →" [ref=e298] [cursor=pointer]:
            - /url: https://techsmarthire.com
  - alert [ref=e299]
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | import { login } from "../Util/randomEmailGenerator";
  3  | import { formatDate, getFutureDate, formatDateTimeLocal } from "../Util/dateHelpers";
  4  | const BASE_URL = "https://eventhub.rahulshettyacademy.com";
  5  | test("@web Single ticket booking is eligible for refund", async ({ page }) => {
  6  |   let seatsBeforeBooking = 0;
  7  |   await page.goto(`${BASE_URL}/login`);
  8  |   await login(page);
  9  |   await page.locator("#nav-events").click();
> 10 |   await page.locator("#event-card").first().locator("#book-now-btn").click();
     |                                                                      ^ TimeoutError: locator.click: Timeout 10000ms exceeded.
  11 |   await expect(page.locator("#ticket-count")).toHaveText("1");
  12 |   await page.getByLabel("Full Name").fill("John Smith");
  13 |   await page.getByLabel("Email").fill("john.smith@gmail.com");
  14 |   await page.getByPlaceholder("+91 98765 43210").fill("+91 7687687666");
  15 |   await page.locator("button.confirm-booking-btn").click();
  16 |   await page.getByText("View My Bookings").click();
  17 |   await page.getByText("My Bookings").first().waitFor();
  18 |   await expect(page).toHaveURL(`${BASE_URL}/bookings`);
  19 |   await page.locator("[href*=bookings] button").first().click();
  20 |   await expect(page.getByText("Booking Information")).toBeVisible();
  21 |   let bookingRef = (await page.locator("span.font-mono.font-bold").textContent()).trim();
  22 |   let eventTitle = (await page.locator("h1").textContent()).trim();
  23 |   await expect(bookingRef.charAt(0)).toBe(eventTitle.charAt(0));
  24 |   await page.locator("#check-refund-btn").click();
  25 |   await expect(page.locator("#refund-spinner")).toBeVisible();
  26 |   await expect(page.locator("#refund-spinner")).toBeHidden({ timout: 6000 });
  27 |   await expect(page.locator("#refund-result")).toBeVisible();
  28 |   await expect(page.locator("#refund-result")).toContainText("Eligible for refund");
  29 |   await expect(page.locator("#refund-result")).toContainText(
  30 |     "Single-ticket bookings qualify for a full refund",
  31 |   );
  32 | });
  33 | 
  34 | test("Group ticket booking is NOT eligible for refund", async ({ page }) => {
  35 |   await page.goto(`${BASE_URL}/login`);
  36 |   await login(page);
  37 |   await page.locator("#nav-events").click();
  38 |   await page.locator("#event-card").first().locator("#book-now-btn").click();
  39 |   await expect(page.locator("#ticket-count")).toHaveText("1");
  40 |   await page.locator('button:has-text("+")').click();
  41 |   await page.locator('button:has-text("+")').click();
  42 |   await expect(page.locator("#ticket-count")).toHaveText("3");
  43 |   await page.getByLabel("Full Name").fill("John Cena");
  44 |   await page.getByLabel("Email").fill("john.smith@gmail.com");
  45 |   await page.getByPlaceholder("+91 98765 43210").fill("+91 7687687666");
  46 |   await page.locator("button.confirm-booking-btn").click();
  47 |   await page.getByText("View My Bookings").click();
  48 |   await page.getByText("My Bookings").first().waitFor();
  49 |   await expect(page).toHaveURL(`${BASE_URL}/bookings`);
  50 |   await page.locator("[href*=bookings] button").first().waitFor();
  51 |   await page.reload();
  52 |   await page.locator("[href*=bookings] button").first().click();
  53 |   await expect(page.getByText("Booking Information")).toBeVisible();
  54 |   let groupBookingRef = (await page.locator("span.font-mono.font-bold").textContent()).trim();
  55 |   let eventGroupTitle = (await page.locator("h1").textContent()).trim();
  56 |   await expect(groupBookingRef.charAt(0)).toBe(eventGroupTitle.charAt(0));
  57 |   await page.locator("#check-refund-btn").click();
  58 |   await expect(page.locator("#refund-spinner")).toBeVisible();
  59 |   await expect(page.locator("#refund-spinner")).toBeHidden({ timout: 7000 });
  60 |   await expect(page.locator("#refund-result")).toBeVisible();
  61 |   await expect(page.locator("#refund-result")).toContainText("Not eligible for refund");
  62 |   await expect(page.locator("#refund-result")).toContainText(
  63 |     "Group bookings (3 tickets) are non-refundable",
  64 |   );
  65 | });
  66 | 
```