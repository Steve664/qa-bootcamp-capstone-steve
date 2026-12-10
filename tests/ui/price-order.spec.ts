
import { test, expect } from '@playwright/test';
import { ToolshopPage } from '../Pages/ToolshopPage';

test('TS-13 - Sort products by price low to high', async ({ page }) => {
  const toolshop = new ToolshopPage(page);

  await toolshop.goto();

  // Wait for the initial products to appear
  await expect(toolshop.productCards.first()).toBeVisible();

  // Select ascending price order
  await toolshop.sortPriceLowToHigh();

  await expect(toolshop.sortDropdown).toHaveValue('price,asc');

  // Wait until the first page is sorted
  await expect.poll(async () => {
    const prices = await toolshop.getProductPrices();

    return prices.every(
      (price, index) => index === 0 || price >= prices[index - 1]
    );
  }, { timeout: 15000 }).toBe(true);

  const prices = await toolshop.getProductPrices();

  console.log('Sorted first page prices:', prices);

  expect(prices.length).toBeGreaterThan(0);
});
