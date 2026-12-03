// @ts-check
import { test, expect } from '../fixtures/fixtures.js';
import { users } from '../test-data/users.js';

test.describe('Cart page', () => {
// Before each test: already logged in (storageState) → open Products page
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

    test('added products are shown in the cart', { tag: '@smoke' }, async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await inventoryPage.openCart();

    await expect(cartPage.title).toHaveText('Your Cart');
    await expect(cartPage.cartItems).toHaveCount(2);
    await expect(cartPage.itemNames).toHaveText(['Sauce Labs Backpack', 'Sauce Labs Bike Light']);
  });

  test('remove a product from the cart', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await inventoryPage.openCart();

    await cartPage.removeItem('Sauce Labs Backpack');

    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.itemNames).toHaveText(['Sauce Labs Bike Light']);
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('continue shopping goes back to products', async ({ page, inventoryPage, cartPage }) => {
    await inventoryPage.openCart();
    await cartPage.continueShopping();

    await expect(page).toHaveURL(/inventory/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

});