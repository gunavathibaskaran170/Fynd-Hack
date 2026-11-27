const { test, expect } = require('@playwright/test');
const path = require('path');
const { pathToFileURL } = require('url');

const PAGE_URL = pathToFileURL(path.join(__dirname, '..', 'index.html')).href;
const byId = (page, id) => page.getByTestId(id);

// Clean state: a fresh page (new browser context per test, no storage used by the app).
test.beforeEach(async ({ page }) => {
  await page.goto(PAGE_URL);
  await expect(byId(page, 'order-total')).toHaveText('₹0');
});

// ---------- The three required checks ----------

test('1. successful checkout shows one confirmation with an order reference', async ({ page }) => {
  await byId(page, 'add-notebook').click();
  await byId(page, 'name-input').fill('Asha');
  await byId(page, 'place-order').click();

  await expect(byId(page, 'confirmation')).toBeVisible();
  await expect(byId(page, 'order-reference')).toHaveText(/^ORD-\d{5}$/);
  await expect(byId(page, 'confirmation-message')).toContainText('Asha');
  await expect(byId(page, 'confirmation-total')).toHaveText('₹250');
});

test('2. missing name blocks checkout, shows a clear message, and keeps the cart', async ({ page }) => {
  await byId(page, 'add-notebook').click();
  await byId(page, 'inc-notebook').click();            // qty 2
  await byId(page, 'place-order').click();

  await expect(byId(page, 'name-error')).toHaveText('Please enter your name.');
  await expect(byId(page, 'confirmation')).toBeHidden();
  // Customer's input is preserved
  await expect(byId(page, 'qty-notebook')).toHaveValue('2');
  await expect(byId(page, 'order-total')).toHaveText('₹500');
});

test('3. quantity change updates line totals and the exact order total', async ({ page }) => {
  await byId(page, 'add-notebook').click();
  await byId(page, 'qty-notebook').fill('3');
  await expect(byId(page, 'line-total-notebook')).toHaveText('₹750');
  await expect(byId(page, 'order-total')).toHaveText('₹750');

  await byId(page, 'add-penset').click();
  await expect(byId(page, 'order-total')).toHaveText('₹870');   // 750 + 120

  await byId(page, 'qty-penset').fill('2');
  await expect(byId(page, 'line-total-penset')).toHaveText('₹240');
  await expect(byId(page, 'order-total')).toHaveText('₹990');   // 750 + 240

  await byId(page, 'remove-notebook').click();
  await expect(byId(page, 'order-total')).toHaveText('₹240');
});

// ---------- Extra checks covering the manual-test risks ----------

test('4. empty cart blocks checkout even when a name is entered', async ({ page }) => {
  await byId(page, 'name-input').fill('Asha');
  await byId(page, 'place-order').click();

  await expect(byId(page, 'cart-error')).toContainText('Your cart is empty');
  await expect(byId(page, 'confirmation')).toBeHidden();
  await expect(byId(page, 'name-input')).toHaveValue('Asha');   // typed text preserved
});

test('5. double-clicking Place Order produces exactly one confirmation', async ({ page }) => {
  await byId(page, 'add-penset').click();
  await byId(page, 'name-input').fill('Asha');
  await byId(page, 'place-order').dblclick();

  await expect(byId(page, 'confirmation')).toHaveCount(1);
  await expect(byId(page, 'confirmation')).toBeVisible();
  await expect(byId(page, 'order-reference')).toHaveCount(1);
  const ref = await byId(page, 'order-reference').textContent();

  // Fire two more submits straight at the form (bypasses the disabled button)
  await page.evaluate(() => {
    const f = document.getElementById('checkout-form');
    f.requestSubmit(); f.requestSubmit();
  });
  await expect(byId(page, 'order-reference')).toHaveText(ref);  // reference did not change
  await expect(byId(page, 'confirmation')).toHaveCount(1);
});
