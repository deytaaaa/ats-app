import { test as base, expect } from '@playwright/test';

const email = 'test@ats.com';
const password = 'TestATS123!';

base('global auth setup', async ({ page }) => {
  await page.goto('/login');

  // Login form selectors (based on app/page.tsx)
  await page.getByPlaceholder('you@example.com').fill(email);
  await page.getByPlaceholder('••••••••').fill(password);
  await page.getByRole('button', { name: /sign in/i }).click();

  await page.waitForURL('**/dashboard');
  await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible();
});

