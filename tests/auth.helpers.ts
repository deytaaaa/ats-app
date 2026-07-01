import { expect, Page } from '@playwright/test';

export const email = 'test@ats.com';
export const password = 'TestATS123!';

export async function gotoLogin(page: Page) {
  await page.goto('/login');
  // Login page renders quickly; just wait for email input.
  await expect(page.getByPlaceholder('you@example.com')).toBeVisible();
}

export async function gotoRegister(page: Page) {
  await page.goto('/register');
  await expect(page.getByPlaceholder('you@example.com')).toBeVisible();
}

export async function doLogin(page: Page, opts?: { email?: string; password?: string }) {
  const e = opts?.email ?? email;
  const p = opts?.password ?? password;

  await gotoLogin(page);
  await page.getByPlaceholder('you@example.com').fill(e);
  await page.locator('input[type="password"]').fill(p);
  await page.getByRole('button', { name: /sign in/i }).click();

  await page.waitForLoadState('networkidle');
  await page.waitForURL('**/dashboard', { timeout: 60_000 });
}


export async function doLogout(page: Page) {
  // Ensure we're logged in before trying to logout
  await doLogin(page, { email, password });

  await page.waitForLoadState('networkidle');
  await page.goto('/dashboard');

  const candidates = [
    () => page.getByRole('button', { name: /logout/i }),
    () => page.getByText('Logout'),
    () => page.locator('button:has-text("Logout")'),
  ];

  let clicked = false;
  for (const pick of candidates) {
    const el = pick();
    try {
      await el.waitFor({ state: 'visible', timeout: 5_000 });
      await el.click();
      clicked = true;
      break;
    } catch {
      // try next selector
    }
  }

  if (!clicked) {
    throw new Error('Logout button not found using any known selector');
  }

  await page.waitForURL('**/login', { timeout: 60_000 });
}


