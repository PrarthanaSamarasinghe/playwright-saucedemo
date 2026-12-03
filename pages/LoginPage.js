// The Login page: all its locators and actions live here
export class LoginPage {

  // 1. Runs when we write: new LoginPage(page)
  constructor(page) {
    this.page = page;

    // 2. Locators: written ONCE
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton   = page.getByRole('button', { name: 'Login' });
    this.errorMessage  = page.getByTestId('error');
  }

  // 3. Actions: what a user can do on this page
  async goto() {
    await this.page.goto('/');
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}