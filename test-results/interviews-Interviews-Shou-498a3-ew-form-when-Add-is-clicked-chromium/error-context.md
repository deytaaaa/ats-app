# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: interviews.spec.ts >> Interviews >> Should open interview form when Add is clicked
- Location: tests\interviews.spec.ts:34:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('button', { name: /save|submit|create/i }).first()
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 15000ms
  - waiting for getByRole('button', { name: /save|submit|create/i }).first()

```

```yaml
- complementary:
  - complementary:
    - text: ATS Job Application Tracking
    - navigation:
      - link "Dashboard":
        - /url: /dashboard
      - link "Applications":
        - /url: /applications
      - link "Interviews":
        - /url: /interviews
      - link "Settings":
        - /url: /settings
- main:
  - link "Add Application":
    - /url: /applications/new
    - button "Add Application"
  - button "Logout"
  - text: Interviews Track upcoming and past interviews.
  - button "Upcoming"
  - button "Past"
  - button "Add"
  - text: Add interview
  - button "Close"
  - text: No application selected. Please open this page from an application detail page. Interviews Track upcoming and past interviews
  - button "Add"
  - table:
    - rowgroup:
      - row "Date Type Interviewer Outcome Actions":
        - columnheader "Date"
        - columnheader "Type"
        - columnheader "Interviewer"
        - columnheader "Outcome"
        - columnheader "Actions"
    - rowgroup:
      - row "No interviews found.":
        - cell "No interviews found."
  - text: "Tip: To add/edit interviews tied to an application, open this page with an"
  - code: application_id
  - text: query param.
- alert
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test'
  2  | import { doLogin, email, password } from './auth.helpers'
  3  | 
  4  | test.describe('Interviews', () => {
  5  |   test.setTimeout(120_000)
  6  | 
  7  |   test.beforeEach(async ({ page }) => {
  8  |     await doLogin(page, { email, password })
  9  |   })
  10 | 
  11 |   test('Should show interviews page', async ({ page }) => {
  12 |     await page.goto('/interviews')
  13 |     await page.waitForLoadState('networkidle')
  14 |     await expect(page.locator('div').filter({ hasText: /^Interviews$/ }).first()).toBeVisible()
  15 |   })
  16 | 
  17 |   test('Should show empty state when no interviews', async ({ page }) => {
  18 |   await page.goto('/interviews')
  19 |   await page.waitForLoadState('networkidle')
  20 |   // Check past interviews which may be empty
  21 |   await page.getByRole('button', { name: 'Past' }).click()
  22 |   await page.waitForTimeout(1500)
  23 |   // Just verify the page loaded correctly
  24 |   await expect(page.locator('table')).toBeVisible({ timeout: 10000 })
  25 | })
  26 | 
  27 |   test('Should show Add button on interviews page', async ({ page }) => {
  28 |   await page.goto('/interviews')
  29 |   await page.waitForLoadState('networkidle')
  30 |   await page.waitForTimeout(2000)
  31 |   await expect(page.getByRole('button', { name: 'Add' }).first()).toBeVisible({ timeout: 15000 })
  32 | })
  33 | 
  34 |   test('Should open interview form when Add is clicked', async ({ page }) => {
  35 |   await page.goto('/interviews')
  36 |   await page.waitForLoadState('networkidle')
  37 |   await page.waitForTimeout(2000)
  38 |   await page.getByRole('button', { name: 'Add' }).nth(1).click()
  39 |   await page.waitForTimeout(1500)
  40 |   await expect(
  41 |     page.getByRole('button', { name: /save|submit|create/i }).first()
> 42 |   ).toBeVisible({ timeout: 15000 })
     |     ^ Error: expect(locator).toBeVisible() failed
  43 | })
  44 | 
  45 |   test('Should add an interview successfully', async ({ page }) => {
  46 |   const appId = '448e4738-b1aa-4443-9546-94c8a402c8db'
  47 | 
  48 |   await page.goto(`/interviews?application_id=${appId}`)
  49 |   await page.waitForLoadState('networkidle')
  50 |   await page.waitForTimeout(1000)
  51 | 
  52 |   // Click the page-level Add button
  53 |   await page.getByRole('button', { name: 'Add' }).nth(2).click()
  54 |   await page.waitForTimeout(1500)
  55 | 
  56 |   // Verify form appeared
  57 |   await expect(page.getByText('Add interview')).toBeVisible({ timeout: 10000 })
  58 | 
  59 |   // Use a date within next 365 days
  60 |   await page.locator('input[type="date"]').first().fill('2026-09-20')
  61 |   await page.waitForTimeout(500)
  62 | 
  63 |   // Submit
  64 |   await page.getByRole('button', { name: 'Save' }).first().click()
  65 |   await page.waitForTimeout(3000)
  66 |   await page.waitForLoadState('networkidle')
  67 | 
  68 |   // Switch to Past view to see all interviews
  69 |   await page.getByRole('button', { name: 'Past' }).click()
  70 |   await page.waitForTimeout(2000)
  71 |   await page.waitForLoadState('networkidle')
  72 | 
  73 |   // Switch back to Upcoming
  74 |   await page.getByRole('button', { name: 'Upcoming' }).click()
  75 |   await page.waitForTimeout(2000)
  76 |   await page.waitForLoadState('networkidle')
  77 | 
  78 |   // Verify any interview date is visible
  79 |   await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 15000 })
  80 | })
  81 | })
```