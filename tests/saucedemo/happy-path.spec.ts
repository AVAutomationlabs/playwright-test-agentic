import { test, expect } from '@playwright/test';

test.describe('Saucedemo Cart - Happy Path', () => {
  test.beforeEach(async ({ page }) => {
    // Login before each test
    await page.goto('https://www.saucedemo.com');
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  });

  test('should add item to cart and complete purchase', async ({ page }) => {
    // AC1: Add Sauce Labs Backpack to cart
    const addButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    await addButton.click();
    
    // Verify button changed to Remove
    const removeButton = page.locator('[data-test="remove-sauce-labs-backpack"]');
    await expect(removeButton).toBeVisible();
    
    // Verify cart badge shows 1
    const badge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(badge).toContainText('1');
    
    // AC2: Navigate to cart
    await page.click('[data-test="shopping-cart-link"]');
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
    
    // Verify cart contains item
    const cartItem = page.locator('.cart_item_label > a');
    await expect(cartItem).toContainText('Sauce Labs Backpack');
    
    // Verify price is displayed
    const price = page.locator('[data-test="inventory-item-price"]');
    await expect(price).toContainText('29.99');
    
    // AC3: Click Checkout
    await page.click('[data-test="checkout"]');
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
    
    // AC4: Fill checkout form
    await page.fill('[data-test="firstName"]', 'John');
    await page.fill('[data-test="lastName"]', 'Doe');
    await page.fill('[data-test="postalCode"]', '12345');
    
    // Click Continue
    await page.click('[data-test="continue"]');
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
    
    // Verify overview page shows item and totals
    const itemInOverview = page.locator('.cart_item_label > a');
    await expect(itemInOverview).toContainText('Sauce Labs Backpack');
    
    const total = page.locator('[data-test="total-label"]');
    await expect(total).toBeVisible();
    
    // AC5: Click Finish
    await page.click('[data-test="finish"]');
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
    
    // Verify order confirmation message
    const successMessage = page.locator('text=Thank you for your order');
    await expect(successMessage).toBeVisible();
    
    // AC6: Click Back Home
    await page.click('[data-test="back-to-products"]');
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    
    // Verify cart is cleared (no badge)
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).not.toBeVisible();
  });

  test('should add multiple items to cart', async ({ page }) => {
    // Add Backpack
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    
    // Add Bike Light
    await page.click('[data-test="add-to-cart-sauce-labs-bike-light"]');
    
    // Verify badge shows 2
    const badge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(badge).toContainText('2');
    
    // Go to cart
    await page.click('[data-test="shopping-cart-link"]');
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
    
    // Verify both items are in cart
    const cartItems = page.locator('[data-test="inventory-item-name"]');
    await expect(cartItems).toHaveCount(2);
  });
});
