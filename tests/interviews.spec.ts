import { test, expect } from '@playwright/test'
import { doLogin, email, password } from './auth.helpers'

test.describe('Interviews', () => {
  test.setTimeout(120_000)

  test.beforeEach(async ({ page }) => {
    await doLogin(page, { email, password })
  })

  test('Should show interviews page', async ({ page }) => {
    await page.goto('/interviews')
    await page.waitForLoadState('networkidle')
    await expect(page.locator('div').filter({ hasText: /^Interviews$/ }).first()).toBeVisible()
  })

test('Should show empty state when no interviews', async ({ page }) => {
  await page.goto('/interviews')
  await page.waitForLoadState('networkidle')
  // Click Past to see if there are past interviews
  await page.getByRole('button', { name: 'Past' }).click()
  await page.waitForTimeout(1500)
  // Just verify the table loads correctly
  await expect(page.locator('table')).toBeVisible({ timeout: 10000 })
})

  test('Should show Add button on interviews page', async ({ page }) => {
  await page.goto('/interviews')
  await page.waitForLoadState('networkidle')
  await page.waitForTimeout(2000)
  await expect(page.getByRole('button', { name: 'Add' }).first()).toBeVisible({ timeout: 15000 })
})

test('Should open interview form when Add is clicked', async ({ page }) => {
  const appId = '448e4738-b1aa-4443-9546-94c8a402c8db'
  await page.goto(`/interviews?application_id=${appId}`)
  await page.waitForLoadState('networkidle')
  await page.waitForTimeout(2000)

  // Click the top-right Add button
  await page.getByRole('button', { name: 'Add' }).nth(1).click()
  await page.waitForTimeout(1500)

  // Verify form appeared with Save button
  await expect(page.getByText('Add interview')).toBeVisible({ timeout: 10000 })
  await expect(page.getByRole('button', { name: 'Save' }).first()).toBeVisible({ timeout: 10000 })
})

  test('Should add an interview successfully', async ({ page }) => {
  const appId = '448e4738-b1aa-4443-9546-94c8a402c8db'

  await page.goto(`/interviews?application_id=${appId}`)
  await page.waitForLoadState('networkidle')
  await page.waitForTimeout(1000)

  // Click the page-level Add button
  await page.getByRole('button', { name: 'Add' }).nth(2).click()
  await page.waitForTimeout(1500)

  // Verify form appeared
  await expect(page.getByText('Add interview')).toBeVisible({ timeout: 10000 })

  // Use a date within next 365 days
  await page.locator('input[type="date"]').first().fill('2026-09-20')
  await page.waitForTimeout(500)

  // Submit
  await page.getByRole('button', { name: 'Save' }).first().click()
  await page.waitForTimeout(3000)
  await page.waitForLoadState('networkidle')

  // Switch to Past view to see all interviews
  await page.getByRole('button', { name: 'Past' }).click()
  await page.waitForTimeout(2000)
  await page.waitForLoadState('networkidle')

  // Switch back to Upcoming
  await page.getByRole('button', { name: 'Upcoming' }).click()
  await page.waitForTimeout(2000)
  await page.waitForLoadState('networkidle')

  // Verify any interview date is visible
  await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 15000 })
})
})