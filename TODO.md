# TODO - Playwright E2E Tests (ATS)

## Step 1: Setup Playwright
- [x] Install Playwright tooling (interactive init may require manual prompts)
- [x] Add `playwright.config.ts` with baseURL, chromium, screenshots/video on failure
- [ ] Ensure auth storage setup at `playwright/.auth/user.json`

## Step 2: Auth session + tests (auth.spec.ts)
- [ ] Create `playwright/auth.setup.ts` (or equivalent) to login once and persist storageState
- [ ] Fix/align selectors if needed
- [ ] Run `npx playwright test tests/auth.spec.ts`

## Step 3: Implement remaining test suites (file-by-file)
- [ ] `tests/applications.spec.ts`
- [ ] `tests/dashboard.spec.ts`
- [ ] `tests/interviews.spec.ts`

