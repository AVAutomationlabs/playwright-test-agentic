import { test, expect } from '@playwright/test';

test.describe('Saucedemo Seed - Login and Setup', () => {
  test('should login successfully with standard_user', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    
    // Fill credentials
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    
    // Click login
    await page.click('[data-test="login-button"]');
    
    // Verify we're on inventory page
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    
    // Verify products are displayed
    const products = await page.locator('[data-test="inventory-item"]');
    await expect(products).not.toHaveCount(0);
  });
});
