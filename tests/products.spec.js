// @ts-check
import { test, expect } from '../fixtures/fixtures.js';
import { users } from '../test-data/users.js';

test.describe('Products page', () => {

  // Before each test: already logged in (storageState) → open Products page
    test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  test('shows 6 products', async ({ inventoryPage }) => {
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.products).toHaveCount(6);
  });

    test('add one product to the cart', { tag: '@smoke' }, async ({ inventoryPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');

    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('add two products to the cart', async ({ inventoryPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');

    await expect(inventoryPage.cartBadge).toHaveText('2');
  });

});