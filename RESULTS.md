# RESULTS

## Test Execution Results

### Environment

- Browser: Chromium
- Application: Mini Store Checkout
- Test Framework: Playwright

### Test Cases Executed

| #   | Test Case                                        | Result  |
| --- | ------------------------------------------------ | ------- |
| 1   | Empty cart prevents order placement              | ✅ Pass |
| 2   | Name field validation displays error when empty  | ✅ Pass |
| 3   | Order summary updates when products are added    | ✅ Pass |
| 4   | Complimentary shipping badge displayed correctly | ✅ Pass |
| 5   | Place Order button remains visible and enabled   | ✅ Pass |

## Evidence

### Test 1: Empty Cart Validation

**Observed Result:**

- Cart subtotal = ₹0
- Order total = ₹0
- Validation message displayed:
  > "Your cart is empty. Add at least one item before placing an order."
- Order was not submitted.

**Status:** ✅ Pass

### Test 2: Customer Name Required

**Observed Result:**

- Name field left empty.
- Validation message displayed:
  > "Please enter your name."
- Form prevented submission.

**Status:** ✅ Pass

### Test 3: Order Summary Calculation

**Observed Result:**

- Items added to cart.
- Subtotal displayed as ₹490.
- Complimentary shipping applied.
- Order total displayed as ₹490.

**Status:** ✅ Pass

### Test 4: Complimentary Shipping Display

**Observed Result:**

- Shipping section displayed badge:
  > "COMPLIMENTARY"
- No shipping charge added to total.

**Status:** ✅ Pass

### Test 5: Place Order Button Visibility

**Observed Result:**

- Place Order button displayed correctly.
- Button remained accessible throughout checkout flow.

**Status:** ✅ Pass

## Final Result

**Total Tests Executed:** 5  
**Passed:** 5  
**Failed:** 0

✅ All test cases passed successfully.
