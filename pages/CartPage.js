// The Cart page ("Your Cart")
export class CartPage {

  constructor(page) {
    this.page = page;

    // Locators
    this.title          = page.getByTestId('title');
    this.cartItems      = page.getByTestId('inventory-item');
    this.itemNames      = page.getByTestId('inventory-item-name');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    this.continueButton = page.getByRole('button', { name: 'Continue Shopping' });
  }

  // Actions
  async goto() {
    await this.page.goto('/cart.html');
  }

  // Remove one item, by its name
  async removeItem(productName) {
    await this.cartItems
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Remove' })
      .click();
  }

  async checkout() {
    await this.checkoutButton.click();
  }

  async continueShopping() {
    await this.continueButton.click();
  }
}