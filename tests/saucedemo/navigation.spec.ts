import { test, expect } from '@playwright/test';

test.describe('Saucedemo - Navigation & Cancellation', () => {
  test.beforeEach(async ({ page }) => {
    // Login before each test
    await page.goto('https://www.saucedemo.com');
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  });

  test('should continue shopping from cart', async ({ page }) => {
    // Add item
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    
    // Go to cart
    await page.click('[data-test="shopping-cart-link"]');
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
    
    // Click Continue Shopping
    const continueShoppingBtn = page.locator('[data-test="continue-shopping"]');
    await continueShoppingBtn.click();
    
    // Should return to inventory
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    
    // Item should still be in cart (badge shows 1)
    const badge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(badge).toContainText('1');
  });

  test('should cancel from checkout information page', async ({ page }) => {
    // Add item
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    
    // Go to cart
    await page.click('[data-test="shopping-cart-link"]');
    
    // Click Checkout
    await page.click('[data-test="checkout"]');
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
    
    // Click Cancel
    const cancelBtn = page.locator('[data-test="cancel"]');
    await cancelBtn.click();
    
    // Should return to cart
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
    
    // Item should still be in cart
    const cartItem = page.locator('.cart_item_label > a');
    await expect(cartItem).toContainText('Sauce Labs Backpack');
  });

  test('should cancel from checkout overview page', async ({ page }) => {
    // Add item
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    
    // Go to cart and checkout
    await page.click('[data-test="shopping-cart-link"]');
    await page.click('[data-test="checkout"]');
    
    // Fill form and continue
    await page.fill('[data-test="firstName"]', 'John');
    await page.fill('[data-test="lastName"]', 'Doe');
    await page.fill('[data-test="postalCode"]', '12345');
    await page.click('[data-test="continue"]');
    
    // Should be on overview page
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
    
    // Click Cancel
    const cancelBtn = page.locator('[data-test="cancel"]');
    await cancelBtn.click();
    
    // Cancel from overview returns to inventory (not cart)
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  });

  test('should remove item from cart', async ({ page }) => {
    // Add item
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    
    // Go to cart
    await page.click('[data-test="shopping-cart-link"]');
    
    // Verify item is in cart
    const badge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(badge).toContainText('1');
    
    // Remove item
    const removeBtn = page.locator('[data-test="remove-sauce-labs-backpack"]');
    await removeBtn.click();
    
    // Verify cart badge is gone
    await expect(badge).not.toBeVisible();
    
    // Go back to inventory
    const continueShoppingBtn = page.locator('[data-test="continue-shopping"]');
    await continueShoppingBtn.click();
    
    // Verify button is "Add to cart" again
    const addBtn = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    await expect(addBtn).toBeVisible();
  });
});
