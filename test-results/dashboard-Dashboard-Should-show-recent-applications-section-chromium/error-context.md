# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dashboard.spec.ts >> Dashboard >> Should show recent applications section
- Location: tests\dashboard.spec.ts:30:7

# Error details

```
Test timeout of 120000ms exceeded.
```

```
Error: page.goto: Test timeout of 120000ms exceeded.
Call log:
  - navigating to "http://localhost:3000/dashboard", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - complementary [ref=e4]:
    - complementary [ref=e5]:
      - generic [ref=e6]:
        - generic [ref=e7]: ATS
        - generic [ref=e8]: Job Application Tracking
      - navigation [ref=e9]:
        - link "Dashboard" [ref=e10] [cursor=pointer]:
          - /url: /dashboard
        - link "Applications" [ref=e11] [cursor=pointer]:
          - /url: /applications
        - link "Interviews" [ref=e12] [cursor=pointer]:
          - /url: /interviews
        - link "Settings" [ref=e13] [cursor=pointer]:
          - /url: /settings
  - main [ref=e14]:
    - generic [ref=e16]:
      - link "Add Application" [ref=e17] [cursor=pointer]:
        - /url: /applications/new
        - button "Add Application" [ref=e18]
      - button "Logout" [ref=e19]
    - generic [ref=e22]:
      - heading "Dashboard" [level=1] [ref=e23]
      - paragraph [ref=e24]: Track progress across your job search.
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test'
  2  | 
  3  | import { doLogin, email, password } from './auth.helpers'
  4  | 
  5  | test.describe('Dashboard', () => {
  6  |   test.setTimeout(120_000)
  7  | 
  8  |   test.beforeEach(async ({ page }) => {
  9  |     await doLogin(page, { email, password })
  10 |   })
  11 | 
  12 |   test('Should show dashboard page after login', async ({ page }) => {
  13 |     await page.goto('/dashboard')
  14 |     await page.waitForLoadState('networkidle')
  15 | 
  16 |     // Dashboard title can be nested in non-semantic elements.
  17 |     await expect(page.locator('text=/dashboard/i').first()).toBeVisible()
  18 | 
  19 |   })
  20 | 
  21 | 
  22 |   test('Should show stat cards on dashboard', async ({ page }) => {
  23 |     await page.goto('/dashboard')
  24 |     await page.waitForLoadState('networkidle')
  25 | 
  26 |     // StatCard titles include: Total Applications, Applied, Interviews, Offers
  27 |     await expect(page.getByText(/total/i)).toBeVisible()
  28 |   })
  29 | 
  30 |   test('Should show recent applications section', async ({ page }) => {
> 31 |     await page.goto('/dashboard')
     |                ^ Error: page.goto: Test timeout of 120000ms exceeded.
  32 |     await page.waitForLoadState('networkidle')
  33 |     await page.waitForTimeout(2000)
  34 |     await expect(page.getByText('Recent Applications')).toBeVisible({ timeout: 15000 })
  35 |   })
  36 | 
  37 | })
  38 | 
  39 | 
```