export class CheckoutPage {
  constructor(page) {
    this.page = page;

    // Step 1: Your Information
    this.firstNameInput  = page.getByPlaceholder('First Name');
    this.lastNameInput   = page.getByPlaceholder('Last Name');
    this.postalCodeInput = page.getByPlaceholder('Zip/Postal Code');
    this.continueButton  = page.getByRole('button', { name: 'Continue' });
    this.errorMessage    = page.getByTestId('error');

    // Step 2: Overview
    this.finishButton    = page.getByRole('button', { name: 'Finish' });

    // Complete page
    this.title           = page.getByTestId('title');
    this.completeHeader  = page.getByTestId('complete-header');
  }

  async fillInformation(firstName, lastName, postalCode) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
    await this.continueButton.click();
  }

  async finish() {
    await this.finishButton.click();
  }
}