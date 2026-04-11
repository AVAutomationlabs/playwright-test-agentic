import { test, expect } from '@playwright/test';

test.describe('Saucedemo - Security & Access Control', () => {
  test('should redirect to login when accessing cart without authentication', async ({ page }) => {
    // Try to access cart directly
    await page.goto('https://www.saucedemo.com/cart.html');
    
    // Should redirect to login
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    
    // Login page should be shown
    const loginButton = page.locator('[data-test="login-button"]');
    await expect(loginButton).toBeVisible();
  });

  test('should redirect to login when accessing checkout step one without authentication', async ({ page }) => {
    // Try to access checkout step one directly
    await page.goto('https://www.saucedemo.com/checkout-step-one.html');
    
    // Should redirect to login
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  test('should redirect to login when accessing checkout step two without authentication', async ({ page }) => {
    // Try to access checkout step two directly
    await page.goto('https://www.saucedemo.com/checkout-step-two.html');
    
    // Should redirect to login
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  test('should redirect to login when accessing checkout complete without authentication', async ({ page }) => {
    // Try to access checkout complete directly
    await page.goto('https://www.saucedemo.com/checkout-complete.html');
    
    // Should redirect to login
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  test('should show login for locked out user', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.fill('[data-test="username"]', 'locked_out_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    
    // Should show error and stay on login page
    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  test('should logout successfully', async ({ page }) => {
    // Login
    await page.goto('https://www.saucedemo.com');
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    
    // Click menu button - using role selector
    const menuButton = page.locator('button').filter({ hasText: 'Open Menu' }).first();
    await menuButton.click();
    
    // Click logout
    const logoutBtn = page.locator('[data-test="logout-sidebar-link"]');
    await logoutBtn.click();
    
    // Should return to login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
});
