
import { Page, Locator } from '@playwright/test';

export class ToolshopPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly productCards: Locator;
readonly productNames: Locator;

constructor(page: Page) {
  this.page = page;

  this.searchInput = page.getByRole('textbox', {
    name: /search/i
  });

  this.searchButton = page.getByRole('button', {
    name: /search/i
  });

  this.productCards = page.locator(
    'a.card[data-test^="product-"]'
  );

  this.productNames = page.locator(
    '[data-test="product-name"]'
  );
}
  async goto() {
    await this.page.goto('https://practicesoftwaretesting.com');
  }
    async searchFor(productName: string) {
  await this.searchInput.fill(productName);

  console.log('Before search:', await this.searchInput.inputValue());

  await this.searchButton.click();

  console.log(
    'After search:',
    await this.productCards.allTextContents()
  );
}

matchingProductCards(productName: string) {
  return this.productCards.filter({
    has: this.page.locator('[data-test="product-name"]')
      .filter({ hasText: new RegExp(productName, 'i') })
  });
}

 
   


}

  
