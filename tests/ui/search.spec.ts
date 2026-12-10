
import { test, expect } from '@playwright/test';
import { ToolshopPage } from '../Pages/ToolshopPage';

test('TS-01 - Search products by name', async ({ page }) => {
  const toolshop = new ToolshopPage(page);

  await toolshop.goto();
  await toolshop.searchFor('pliers');

  // Wait for at least one matching card
  const matchingCards = toolshop.matchingProductCards('pliers');

  await expect(matchingCards.first()).toBeVisible();

  // Wait until every displayed product name matches
  await expect.poll(async () => {
    const names = await toolshop.productNames.allTextContents();

    return names.length > 0 &&
      names.every(name => /pliers/i.test(name));
  }, { timeout: 10000 }).toBe(true);
});