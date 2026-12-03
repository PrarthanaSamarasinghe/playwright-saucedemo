// @ts-check
import { test, expect } from '../fixtures/fixtures.js';
import { users, customer } from '../test-data/users.js';

test.describe('Checkout', () => {

 // Before each test: already logged in (storageState) → add a product, go to checkout
  test.beforeEach(async ({ inventoryPage, cartPage }) => {
    await inventoryPage.goto();
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();
  });

    test('user can complete an order', { tag: '@smoke' }, async ({ page, checkoutPage }) => {
    await checkoutPage.fillInformation(customer.firstName, customer.lastName, customer.postalCode);
    await expect(page).toHaveURL(/checkout-step-two/);

    await checkoutPage.finish();

    await expect(page).toHaveURL(/checkout-complete/);
    await expect(checkoutPage.title).toHaveText('Checkout: Complete!');
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('first name is required', async ({ page, checkoutPage }) => {
    await checkoutPage.fillInformation('', customer.lastName, customer.postalCode);

    await expect(checkoutPage.errorMessage).toContainText('First Name is required');
    await expect(page).toHaveURL(/checkout-step-one/);
  });

});