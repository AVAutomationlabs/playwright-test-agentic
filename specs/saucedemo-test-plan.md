# Saucedemo Cart Functionality Test Plan

## Application Overview

Comprehensive test plan for the Saucedemo e-commerce application's cart and checkout functionality. The application allows users to browse products, add items to cart, review cart contents, and complete checkout with user information validation. Tests cover happy paths, negative scenarios, edge cases, and navigation flows as per the provided user story and business rules.

## Test Scenarios

### 1. Cart and Checkout Functionality

**Seed:** `tests/seed.spec.ts`

#### 1.1. Happy Path: Complete Purchase with Single Item

**File:** `tests/cart/happy-path-checkout.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com
    - expect: Login page loads successfully
  2. Verify login form elements
    - expect: Username and password fields are present
  3. Enter username 'standard_user' and password 'secret_sauce', click Login
    - expect: Login succeeds and redirects to inventory page
  4. Verify inventory page shows products
    - expect: Products are displayed with Add to Cart buttons
  5. Click Add to Cart for 'Sauce Labs Backpack'
    - expect: Button changes to Remove, cart badge shows 1
  6. Click cart icon to navigate to cart
    - expect: Cart page displays item with quantity, description, price, and Remove button
  7. Verify cart contents and pricing
    - expect: Cart shows item total, tax, and total price
  8. Click Checkout button
    - expect: Checkout information form displays with First Name, Last Name, Zip/Postal Code fields
  9. Fill First Name 'John', Last Name 'Doe', Zip '12345'
    - expect: Form accepts valid input
  10. Click Continue button
    - expect: Overview page shows item details, payment info, shipping info, and final total
  11. Click Finish button
    - expect: Order confirmation page displays with success message
  12. Click Back Home button, verify no cart badge
    - expect: Cart is cleared, back on inventory page

#### 1.2. Negative: Attempt Checkout with Empty Cart

**File:** `tests/cart/empty-cart-checkout.spec.ts`

**Steps:**
  1. Login as standard_user
    - expect: Login succeeds
  2. Navigate to cart page
    - expect: Cart page shows no items
  3. Click Checkout button
    - expect: Checkout proceeds (note: demo allows empty cart)
  4. Fill checkout form with valid data
    - expect: Form fields are present
  5. Click Continue, verify empty cart pricing
    - expect: Overview shows $0 totals
  6. Click Cancel button
    - expect: Returns to inventory page

#### 1.3. Negative: Empty Fields in Checkout Form

**File:** `tests/cart/empty-fields-validation.spec.ts`

**Steps:**
  1. Login and add 'Sauce Labs Backpack' to cart
    - expect: Login and add item to cart
  2. Navigate to checkout
    - expect: Checkout form loads
  3. Click Continue without filling any fields
    - expect: Error message 'First Name is required' appears
  4. Verify form does not proceed
    - expect: Error persists
  5. Fill First Name, click Continue again, expect same error for other fields
    - expect: Error clears when field filled

#### 1.4. Navigation: Cancel Checkout at Various Stages

**File:** `tests/cart/cancel-checkout.spec.ts`

**Steps:**
  1. Login and add item to cart
    - expect: Login and add item
  2. Go to checkout, click Cancel on information form
    - expect: Returns to cart page
  3. From cart, go to checkout overview, click Cancel
    - expect: Returns to cart page
  4. From overview, complete checkout, then from confirmation click Back Home
    - expect: Returns to inventory

#### 1.5. Security: Access Cart/Checkout Without Login

**File:** `tests/cart/access-without-login.spec.ts`

**Steps:**
  1. Navigate directly to https://www.saucedemo.com/cart.html
    - expect: Redirects to login page
  2. Navigate to https://www.saucedemo.com/checkout-step-one.html
    - expect: Redirects to login page
  3. Navigate to https://www.saucedemo.com/checkout-step-two.html
    - expect: Redirects to login page

#### 1.6. Edge Case: Multiple Items in Cart

**File:** `tests/cart/multiple-items-cart.spec.ts`

**Steps:**
  1. Login as standard_user
    - expect: Login succeeds
  2. Add two different items to cart
    - expect: Cart badge updates to 2
  3. View cart, verify items, prices, and total calculation
    - expect: Both items displayed with correct quantities and totals
  4. Complete checkout process, verify overview shows both items
    - expect: Checkout proceeds with multiple items

#### 1.7. Edge Case: Remove Item from Cart

**File:** `tests/cart/remove-from-cart.spec.ts`

**Steps:**
  1. Login and add item to cart
    - expect: Login and add item
  2. In cart, click Remove button
    - expect: Item removed, cart empty
  3. Verify cart icon has no badge
    - expect: Cart badge disappears

#### 1.8. Navigation: Continue Shopping from Cart

**File:** `tests/cart/continue-shopping.spec.ts`

**Steps:**
  1. Login and add item to cart
    - expect: Login and add item
  2. Click Continue Shopping button from cart
    - expect: Returns to inventory page
  3. Add another item, verify cart badge updates
    - expect: Can add more items

#### 1.9. UI Validation: Element Presence and States

**File:** `tests/cart/ui-validation.spec.ts`

**Steps:**
  1. On inventory page, verify product images, names, prices, Add to Cart buttons
    - expect: All required elements present
  2. Add item, verify badge shows correct count
    - expect: Cart badge appears and updates
  3. Verify Checkout button present, Continue Shopping present
    - expect: Buttons enabled/disabled appropriately
  4. On checkout form, verify field labels and placeholders
    - expect: Form fields have correct labels

#### 1.10. Negative: Invalid Data in Checkout Form

**File:** `tests/cart/invalid-data-validation.spec.ts`

**Steps:**
  1. Login and add item to cart
    - expect: Login and add item
  2. Navigate to checkout information
    - expect: Go to checkout form
  3. Fill with special characters or numbers in name fields, verify proceeds
    - expect: Form accepts any string input (no specific validation)
  4. Fill zip with letters, verify proceeds
    - expect: Zip accepts any string

#### 1.11. Edge Case: Logout and Re-login

**File:** `tests/cart/logout-preserves-state.spec.ts`

**Steps:**
  1. Login and add item to cart
    - expect: Login and add item
  2. Click menu, Logout
    - expect: Logout succeeds
  3. Verify on login page
    - expect: Login page displayed
  4. Login again, verify cart is empty (state not persisted)
    - expect: Cart state reset
