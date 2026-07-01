import { expect, Page } from '@playwright/test';

const email = 'test@ats.com';
const password = 'TestATS123!';

export async function login(page: Page) {
  await page.goto('/login');

  // Fill and submit
  await page.getByPlaceholder('you@example.com').fill(email);
  await page.locator('input[type="password"]').fill(password);
  await page.getByRole('button', { name: /sign in/i }).click();

  await page.waitForURL('**/dashboard');
  await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible();
}

