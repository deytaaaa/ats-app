import { test, expect } from '@playwright/test'

import { doLogin, email, password } from './auth.helpers'

test.describe('Dashboard', () => {
  test.setTimeout(120_000)

  test.beforeEach(async ({ page }) => {
    await doLogin(page, { email, password })
  })

  test('Should show dashboard page after login', async ({ page }) => {
    await page.goto('/dashboard')
    await page.waitForLoadState('networkidle')

    // Dashboard title can be nested in non-semantic elements.
    await expect(page.locator('text=/dashboard/i').first()).toBeVisible()

  })


  test('Should show stat cards on dashboard', async ({ page }) => {
    await page.goto('/dashboard')
    await page.waitForLoadState('networkidle')

    // StatCard titles include: Total Applications, Applied, Interviews, Offers
    await expect(page.getByText(/total/i)).toBeVisible()
  })

  test('Should show recent applications section', async ({ page }) => {
    await page.goto('/dashboard')
    await page.waitForLoadState('networkidle')
    await page.waitForTimeout(2000)
    await expect(page.getByText('Recent Applications')).toBeVisible({ timeout: 15000 })
  })

})

