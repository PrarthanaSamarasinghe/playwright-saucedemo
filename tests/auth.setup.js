// @ts-check
import { test as setup, expect } from '../fixtures/fixtures.js';
import { users } from '../test-data/users.js';

// Where to save the "visitor pass"
const authFile = 'playwright/.auth/user.json';

setup('log in once and save the session', async ({ page, loginPage }) => {
  await loginPage.goto();
  await loginPage.login(users.standard.username, users.standard.password);
  await expect(page).toHaveURL(/inventory/);   // make sure login worked

  // Save cookies + local storage to the file
  await page.context().storageState({ path: authFile });
});