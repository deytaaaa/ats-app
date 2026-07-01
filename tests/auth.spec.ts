import { test, expect } from '@playwright/test';

import { doLogin, doLogout, gotoLogin, gotoRegister, email, password } from './auth.helpers';

test.describe('Authentication', () => {
  test('Should show login page at /login', async ({ page }) => {
    await gotoLogin(page);
  });

  test('Should show register page at /register', async ({ page }) => {
    test.setTimeout(60_000)
    await gotoRegister(page)
  });

  test('Should register a new account successfully', async ({ page }) => {
    const unique = `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
    const registerEmail = `ats+${unique}@ats.com`;

    await page.goto('/register');
    await page.getByPlaceholder('you@example.com').fill(registerEmail);
    await page.getByPlaceholder('Create a password').fill(password);
    await page.getByRole('button', { name: /create account/i }).click();

    await expect(page.getByText(/account created/i)).toBeVisible();
    await expect(page.getByRole('link', { name: /log in here/i })).toHaveAttribute('href', '/login');
  });

  test('Should login with valid credentials and redirect to /dashboard', async ({ page }) => {
    test.setTimeout(60_000);
    await doLogin(page, { email, password });
    await expect(page).toHaveURL(/dashboard/)
  });

  test('Should show error with invalid credentials', async ({ page }) => {
    await gotoLogin(page);

    await page.getByPlaceholder('you@example.com').fill(email);
    await page.locator('input[type="password"]').fill('wrong-password');
    await page.getByRole('button', { name: /sign in/i }).click();

    await expect(page.getByText(/invalid/i)).toBeVisible();
  });

  test('Should logout and redirect to /login', async ({ page }) => {
    await doLogout(page);
    await expect(page).toHaveURL(/login/);
  });

  test('Should redirect to /login when accessing protected routes', async ({ page }) => {
    await page.goto('/dashboard');
    await expect(page).toHaveURL(/login/);
  });
});