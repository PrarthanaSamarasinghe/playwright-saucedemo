// The Products page (SauceDemo calls it "inventory")
export class InventoryPage {

  constructor(page) {
    this.page = page;

    // Locators
    this.title     = page.getByTestId('title');
    this.products  = page.getByTestId('inventory-item');
    this.cartLink  = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
  }

  // Actions
  async goto() {
    await this.page.goto('/inventory.html');
  }

  // Add one product to the cart, by its name
  async addToCart(productName) {
    await this.products
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Add to cart' })
      .click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}