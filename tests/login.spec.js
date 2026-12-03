// @ts-check
import { test, expect } from '../fixtures/fixtures.js';
import { users, invalidLogins } from '../test-data/users.js';

// Login tests must start LOGGED OUT, so don't use the saved session
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login page', () => {

  test.beforeEach(async ({ loginPage  }) => {
    await loginPage.goto();            // open the login page
  });

  test('user can log in with valid details', { tag: '@smoke' }, async ({ page, loginPage }) => {
    await loginPage.login(users.standard.username,users.standard.password);

    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByText('Products')).toBeVisible();
  });

    // one test for each row in invalidLogins
  for (const data of invalidLogins) {
    test(`login fails: ${data.name}`, async ({ page, loginPage }) => {
      await loginPage.login(data.username, data.password);

      await expect(loginPage.errorMessage).toContainText(data.error);
      await expect(page).toHaveURL('/');   // still on login page
    });
  }

});