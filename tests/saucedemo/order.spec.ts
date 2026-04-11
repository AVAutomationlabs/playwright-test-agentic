import { test, expect } from '@playwright/test';

const SAUCEDEMO_URL = 'https://www.saucedemo.com';
const USERNAME = 'standard_user';
const PASSWORD = 'secret_sauce';

test.describe('Saucedemo Order Completion Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(SAUCEDEMO_URL);
    await page.fill('[data-test="username"]', USERNAME);
    await page.fill('[data-test="password"]', PASSWORD);
    await page.click('[data-test="login-button"]');
    await expect(page).toHaveURL(`${SAUCEDEMO_URL}/inventory.html`);
  });

  test('should complete checkout from overview page and return home', async ({ page }) => {
    // Add a product to cart
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

    // Navigate to cart and begin checkout
    await page.click('[data-test="shopping-cart-link"]');
    await expect(page).toHaveURL(`${SAUCEDEMO_URL}/cart.html`);
    await page.click('[data-test="checkout"]');
    await expect(page).toHaveURL(`${SAUCEDEMO_URL}/checkout-step-one.html`);

    // Fill out checkout information
    await page.fill('[data-test="firstName"]', 'Alex');
    await page.fill('[data-test="lastName"]', 'Taylor');
    await page.fill('[data-test="postalCode"]', '90210');
    await page.click('[data-test="continue"]');

    // Verify checkout overview page
    await expect(page).toHaveURL(`${SAUCEDEMO_URL}/checkout-step-two.html`);
    await expect(page.locator('.cart_item_label > a')).toContainText('Sauce Labs Backpack');
    await expect(page.locator('[data-test="summary_subtotal_label"]')).toBeVisible();

    // Complete order and verify confirmation
    await page.click('[data-test="finish"]');
    await expect(page).toHaveURL(`${SAUCEDEMO_URL}/checkout-complete.html`);
    await expect(page.locator('text=THANK YOU FOR YOUR ORDER')).toBeVisible();
    await expect(page.locator('[data-test="back-to-products"]')).toBeVisible();

    // Return home and verify cart is cleared
    await page.click('[data-test="back-to-products"]');
    await expect(page).toHaveURL(`${SAUCEDEMO_URL}/inventory.html`);
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(0);
  });
});
