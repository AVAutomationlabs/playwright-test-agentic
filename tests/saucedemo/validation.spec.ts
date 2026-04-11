import { test, expect } from '@playwright/test';

test.describe('Saucedemo Checkout - Validation', () => {
  test.beforeEach(async ({ page }) => {
    // Login before each test
    await page.goto('https://www.saucedemo.com');
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    
    // Add an item to cart
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    
    // Go to cart
    await page.click('[data-test="shopping-cart-link"]');
    
    // Click Checkout
    await page.click('[data-test="checkout"]');
  });

  test('should show error when first name is empty', async ({ page }) => {
    // Try to continue without filling fields
    await page.click('[data-test="continue"]');
    
    // Verify error message
    const errorMessage = page.locator('text=First Name is required');
    await expect(errorMessage).toBeVisible();
    
    // Verify still on checkout page
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
  });

  test('should show error when last name is empty', async ({ page }) => {
    // Fill only first name
    await page.fill('[data-test="firstName"]', 'John');
    
    // Try to continue
    await page.click('[data-test="continue"]');
    
    // Verify error message
    const errorMessage = page.locator('text=Last Name is required');
    await expect(errorMessage).toBeVisible();
  });

  test('should show error when zip code is empty', async ({ page }) => {
    // Fill first and last name
    await page.fill('[data-test="firstName"]', 'John');
    await page.fill('[data-test="lastName"]', 'Doe');
    
    // Try to continue
    await page.click('[data-test="continue"]');
    
    // Verify error message
    const errorMessage = page.locator('text=Postal Code is required');
    await expect(errorMessage).toBeVisible();
  });

  test('should allow checkout with valid data', async ({ page }) => {
    // Fill all fields
    await page.fill('[data-test="firstName"]', 'John');
    await page.fill('[data-test="lastName"]', 'Doe');
    await page.fill('[data-test="postalCode"]', '12345');
    
    // Click continue
    await page.click('[data-test="continue"]');
    
    // Verify we moved to overview page
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
    
    // Verify no error messages
    const errorMessages = page.locator('[data-test*="error"]');
    const count = await errorMessages.count();
    expect(count).toBe(0);
  });
});
