# Mini Store Checkout + Playwright Test Suite

A single-page checkout (no backend, no database, no external services) with automated browser tests.

## Features
- Two products with fixed prices: **Notebook ₹250**, **Pen Set ₹120**
- Add to cart, +/− buttons, typed quantity (1–99), remove item
- Line totals and order total update live
- Required field: **Name**
- Blocks checkout on empty cart or blank name, with clear messages; cart and typed text are preserved
- Success shows a confirmation with an order reference (`ORD-12345` format)
- After an order is placed the form is locked, so a double-click cannot create a second confirmation

## Run the page
Open `index.html` in any browser (double-click it). No build step or server needed.

## Run the browser tests
Requires Node.js 18+.

```bash
npm install
npx playwright install chromium
npm test                # headless
npm run test:headed     # watch the browser
npm run report          # open the HTML report (screenshots/traces on failure)
```

## What the tests cover (`tests/checkout.spec.js`)
| # | Test | Required? |
|---|------|-----------|
| 1 | Successful checkout shows confirmation + reference | Required |
| 2 | Missing name blocks checkout, shows message, keeps cart | Required |
| 3 | Quantity change updates line and order totals exactly | Required |
| 4 | Empty cart blocks checkout, keeps typed name | Extra |
| 5 | Double-click Place Order gives exactly one confirmation | Extra |

Design choices: every test starts from a fresh page load (Playwright gives each test a new browser context, and the app stores nothing); tests use `data-testid` selectors and web-first assertions (`toHaveText`, `toBeVisible`, `toHaveCount`) rather than fixed waits.

## Files
`index.html`, `app.js` (the app) · `tests/checkout.spec.js`, `playwright.config.js` (tests) · `TEST_PLAN.md` · `RESULTS.md`
"# Fynd-Hack" 
