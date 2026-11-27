# Test Plan: Mini Checkout

**Scope:** cart, totals, validation, order confirmation. Out of scope: payments, backend, accessibility audit, cross-browser beyond Chromium.

## Risks, ranked by priority
| Priority | Risk | Why it matters | Coverage |
|---|---|---|---|
| P1 | Wrong total or line total | Customer overcharged or undercharged | Auto #3 |
| P1 | Duplicate order from double-click | Customer sees two confirmations and may think they were charged twice | Auto #5, Manual M2 |
| P2 | Order placed with empty cart | Meaningless order | Auto #4, Manual M1 |
| P2 | Order placed without name, or unclear error | Order can't be attributed; customer confused | Auto #2 |
| P2 | Input lost after a validation error | Customer frustration | Auto #2, #4 |
| P3 | Invalid quantity (0, negative, blank, decimal) | Wrong totals | Manual M3 (optional) |
| P3 | Confirmation lacks reference | Customer can't quote the order | Auto #1 |

## Automated cases (Playwright)
| ID | Steps | Expected |
|---|---|---|
| A1 | Add Notebook, enter name, Place Order | Confirmation visible; reference matches `ORD-\d{5}`; message includes name; amount ₹250 |
| A2 | Add Notebook, qty 2, leave name blank, Place Order | Message "Please enter your name."; no confirmation; qty still 2; total ₹500 |
| A3 | Add Notebook, qty 3; add Pen Set; Pen Set qty 2; remove Notebook | ₹750 → ₹870 → ₹990 → ₹240, line totals match |
| A4 | Empty cart, enter name, Place Order | Cart-empty message; no confirmation; name preserved |
| A5 | Add item, enter name, double-click Place Order | Exactly one confirmation and one reference; repeated programmatic submits don't change it |

## Manual cases (record in RESULTS.md)
| ID | Steps | Expected |
|---|---|---|
| M1 | Open page, do not add anything, type a name, click Place Order | "Your cart is empty…" message; no confirmation; name remains |
| M2 | Add an item, type a name, click Place Order as fast as possible several times (rapid double/triple click) | One confirmation, one reference, button disabled afterwards |
| M3 (optional) | Type 0, -1, blank, 1.5, 500 into quantity, then click away | Total never shows NaN/negative; value normalises to 1–99 |

## Entry/exit
Entry: page opens from `index.html`. Exit: all P1/P2 cases pass; any failure is logged as a defect with steps, expected vs actual, and evidence.
