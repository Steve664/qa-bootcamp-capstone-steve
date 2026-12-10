
import { test, expect } from '@playwright/test';

test('TS-09 Apply a minimum and maximum price range.', async ({ request }) => {
  const response = await request.get(
    'https://api.practicesoftwaretesting.com/products',
    {
      params: {
        between: 'price,10,30'
      }
    }
  );

  // Verify successful response
  expect(response.status()).toBe(200);

  const body = await response.json();

  // Verify products are returned
  expect(body.data.length).toBeGreaterThan(0);

  // Verify every product is within the requested price range
  for (const product of body.data) {
    expect(product.price).toBeGreaterThanOrEqual(10);
    expect(product.price).toBeLessThanOrEqual(30);
  }
});
