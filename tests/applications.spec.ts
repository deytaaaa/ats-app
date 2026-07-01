import { test, expect } from '@playwright/test'
import { doLogin, email, password } from './auth.helpers'

test.describe('Applications', () => {
  test.setTimeout(120_000)

  test.beforeEach(async ({ page }) => {
    await doLogin(page, { email, password })
  })

  test('Should show applications page', async ({ page }) => {
    await page.goto('/applications')
    await page.waitForLoadState('networkidle')
    await expect(page.getByRole('columnheader', { name: 'Company' })).toBeVisible()
  })

  test('Should create a new application successfully', async ({ page }) => {
  await page.goto('/applications/new')
  await page.waitForLoadState('networkidle')
  await page.waitForTimeout(2000)

  const uniqueCompany = `Company-${Date.now()}`

  await page.getByPlaceholder('e.g. Stripe').fill(uniqueCompany)
  await page.getByPlaceholder('e.g. Frontend Engineer').fill('Software Engineer')
  await page.locator('select').first().selectOption('Applied')

  await page.getByRole('button', { name: /create application/i }).click()

  await page.waitForURL(/\/applications$/, { timeout: 30000 })
  await page.waitForLoadState('networkidle')
  await expect(page.getByRole('cell', { name: uniqueCompany }).first()).toBeVisible({ timeout: 15000 })
})

  test('Should show application in table after creation', async ({ page }) => {
    await page.goto('/applications')
    await page.waitForLoadState('networkidle')
    await page.waitForTimeout(2000)
    await expect(page.getByRole('columnheader', { name: 'Company' })).toBeVisible({ timeout: 15000 })
    await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 15000 })
  })

  test('Should switch between table and kanban view', async ({ page }) => {
    await page.goto('/applications')
    await page.waitForLoadState('networkidle')

    await page.getByRole('button', { name: /^kanban$/i }).click()
    await expect(
      page.locator('div').filter({ hasText: /^Saved$/ }).first()
    ).toBeVisible()
    await expect(
      page.locator('div').filter({ hasText: /^Applied$/ }).first()
    ).toBeVisible()

    await page.getByRole('button', { name: /^table$/i }).click()
    await expect(page.getByRole('columnheader', { name: 'Company' })).toBeVisible()
  })

  test('Should search applications by company name', async ({ page }) => {
    await page.goto('/applications')
    await page.waitForLoadState('networkidle')

    await page.getByPlaceholder('Company or role').fill('Company')
    await page.waitForTimeout(1500)
    await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 15000 })
  })

  test('Should filter applications by status', async ({ page }) => {
    await page.goto('/applications')
    await page.waitForLoadState('networkidle')

    await page.locator('select').nth(0).selectOption('Applied')
    await page.waitForTimeout(2000)
    await page.waitForLoadState('networkidle')
    await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 15000 })
  })
})