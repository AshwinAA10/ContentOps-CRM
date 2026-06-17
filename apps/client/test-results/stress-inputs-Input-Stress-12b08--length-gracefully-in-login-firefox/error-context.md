# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: stress-inputs.spec.ts >> Input Stress Tests & Malicious Payloads >> Should handle extreme string length gracefully in login
- Location: e2e\stress-inputs.spec.ts:4:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('button', { name: 'Login' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByRole('button', { name: 'Login' })
    - waiting for" http://localhost:5174/" navigation to finish...
    - navigated to "http://localhost:5174/"

```

```yaml
- complementary:
  - button "Ac Acme Corp Pro Plan":
    - text: Ac
    - paragraph: Acme Corp
    - paragraph: Pro Plan
  - heading "Workspace" [level=3]
  - link "Dashboard":
    - /url: /
  - link "Asset Library":
    - /url: /assets
  - link "Campaigns":
    - /url: /campaigns
  - link "AI Repurposer":
    - /url: /repurpose
  - link "Scheduler":
    - /url: /scheduler
  - link "Approvals":
    - /url: /approvals
  - heading "Performance" [level=3]
  - link "Analytics":
    - /url: /analytics
  - link "A/B Testing":
    - /url: /ab-testing
  - link "Predictions":
    - /url: /predictions
  - heading "Administration" [level=3]
  - link "Agencies":
    - /url: /agencies
  - link "Team":
    - /url: /team
  - link "Settings":
    - /url: /settings
  - text: Storage 84%
  - paragraph: 84GB of 100GB used
- banner:
  - link "Workspace":
    - /url: /
  - button "Search or jump to... ⌘ K"
  - button "Ask AI"
  - button "Create"
  - button
  - button "DU"
- main:
  - heading "Operations Command Center" [level=1]
  - paragraph: Real-time pipeline health and required actions.
  - button "Upload Assets"
  - button "Create Campaign"
  - heading "Operations Health" [level=3]
  - text: Excellent 94 / 100
  - paragraph: Based on pipeline velocity & approvals
  - application
  - heading "Published This Week" [level=3]
  - text: +12% 18 assets
  - paragraph: 2 published today
  - application
  - heading "Approval Queue" [level=3]
  - text: "-2 4 waiting"
  - paragraph: "Average review time: 2.4 hrs"
  - application
  - heading "Avg Engagement" [level=3]
  - text: Stable 4.8%
  - paragraph: Across all monitored platforms
  - application
  - heading "Audience Reach" [level=3]
  - button "7D"
  - button "30D"
  - button "90D"
  - button "1Y"
  - application: MonTueWedThuFriSatSun030006000900012000
  - heading "Operations Assistant" [level=2]
  - text: "Active High Severity Confidence: 94% Est. Recovery: +11%"
  - heading "LinkedIn CTR dropped 8%" [level=4]
  - paragraph: The last 3 posts underperformed. Suggest switching to carousel format with a stronger hook.
  - button "Auto Fix"
  - button "Generate Alternatives"
  - text: "Medium Severity Confidence: 88% Est. Impact: +5%"
  - heading "Approval Bottleneck Detected" [level=4]
  - paragraph: 4 posts waiting for review > 24h. Recommend auto-approving trusted creators or pinging reviewers.
  - button "Auto Fix"
  - button "Generate Alternatives"
  - text: "Opportunity Confidence: 92% Est. Impact: High Reach"
  - 'heading "Trending Topic: \"AI Workflows\"" [level=4]'
  - paragraph: Your audience is highly engaged with this topic right now. Draft a quick take?
  - button "Auto Draft"
  - button "Generate Angles"
  - heading "Approval Queue" [level=3]
  - text: 1 waiting
  - heading "Q3 Launch Announcement" [level=4]
  - text: LinkedIn
  - paragraph: Submitted by Sarah Jenkins
  - button "Approve"
  - button "Reject"
  - button "Review Context"
  - heading "Publishing Today" [level=3]
  - text: 3 items Li
  - heading "Q3 Feature Launch Announcement" [level=4]
  - text: LinkedIn • 10:00 AM published
  - button
  - text: Tw
  - heading "Product Tutorial Thread" [level=4]
  - text: Twitter • 2:30 PM scheduled
  - button "Edit"
  - button "Pause"
  - button
  - text: In
  - heading "Behind the Scenes Office Tour" [level=4]
  - text: Instagram • 4:45 PM draft
  - button "Edit"
  - button "Publish Now"
  - button
  - heading "Campaign Health" [level=3]
  - heading "Q3 Enterprise Push" [level=4]
  - text: 75% 1.2M Reach 840 Conversions
  - 'heading "Product Update: Security" [level=4]'
  - text: 40% 450K Reach 210 Conversions
  - 'heading "Webinar: Content Ops at Scale" [level=4]'
  - text: 90% 2.1M Reach 1,400 Conversions
  - heading "Activity Feed" [level=3]
  - text: Live
  - paragraph: AI Analyzing Q3 Campaign Performance
  - text: Just now
  - paragraph: AI Generating Carousel Thumbnails
  - text: 1m ago SA
  - paragraph: Sarah Adams approved Q3 Feature Launch Announcement
  - text: 10m ago JD
  - paragraph: John Doe scheduled Product Tutorial Thread
  - text: 1h ago TC
  - paragraph: TechContent Pro uploaded Cybersecurity eBook Draft.pdf
  - text: 2h ago
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Input Stress Tests & Malicious Payloads', () => {
  4  |   test('Should handle extreme string length gracefully in login', async ({ page }) => {
  5  |     await page.goto('/login');
  6  |     const hugeString = 'a'.repeat(10000); // 10k is enough to test, 100k might hang Playwright fill
  7  |     await page.locator('input[type="email"]').fill(hugeString + '@example.com');
  8  |     await page.locator('input[type="password"]').fill(hugeString);
  9  |     await page.getByRole('button', { name: 'Login' }).click();
  10 |     
  11 |     // Expect native html5 validation or an error message, or just that it doesn't crash
  12 |     await expect(page.locator('body')).toBeVisible();
> 13 |     await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
     |                                                               ^ Error: expect(locator).toBeVisible() failed
  14 |   });
  15 | 
  16 |   test('Should handle Unicode, Emoji, and Zalgo text', async ({ page }) => {
  17 |     await page.goto('/register');
  18 |     const zalgo = 'T̸h̸i̸s̸ ̸i̸s̸ ̸Z̸a̸l̸g̸o̸ ̸t̸e̸x̸t̸ 👩‍👩‍👧‍👦 🚀 🤡 \u0000 \uFFFF';
  19 |     await page.locator('input[name="firstName"]').fill(zalgo);
  20 |     await page.locator('input[name="lastName"]').fill('User');
  21 |     await page.locator('input[type="email"]').fill('zalgo@example.com');
  22 |     await page.locator('input[type="password"]').fill('password123');
  23 |     await page.getByRole('button', { name: 'Sign Up' }).click();
  24 | 
  25 |     // Since it's a mock, it will accept anything. Check if it logs in without crashing
  26 |     await expect(page).toHaveURL('/');
  27 |   });
  28 | 
  29 |   test('Should handle SQL Injection & XSS payloads', async ({ page }) => {
  30 |     await page.goto('/login');
  31 |     const xss = '<script>alert(1)</script><img src=x onerror=alert(2)>';
  32 |     const sqli = "' OR 1=1; DROP TABLE users; --";
  33 |     
  34 |     await page.locator('input[type="email"]').fill(sqli);
  35 |     await page.locator('input[type="password"]').fill(xss);
  36 |     await page.getByRole('button', { name: 'Login' }).click();
  37 |     
  38 |     // Because it's not a valid email, the browser will block it. Just ensure no alert() fired and page didn't crash.
  39 |     await expect(page.locator('body')).toBeVisible();
  40 |   });
  41 | });
  42 | 
```