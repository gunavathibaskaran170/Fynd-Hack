# Results

> Fill this in after running on your own machine. Report only what you actually observed.
> If everything passes, say so. Do not invent a defect.

## Environment
- Date: 
- OS / Browser + version: 
- Node version: 

## Automated run (`npm test`)
Paste the terminal output here:

```
(paste output)
```

| Test | Result |
|---|---|
| 1. Successful checkout | |
| 2. Missing name blocked | |
| 3. Quantity updates exact total | |
| 4. Empty cart blocked | |
| 5. Double-click = one confirmation | |

## Manual tests
### M1: Empty cart
- Steps followed: 
- Expected: error message, no confirmation, name kept
- Actual: 
- Evidence (screenshot file): 

### M2: Rapid double-click
- Steps followed: (how many clicks, how fast)
- Expected: one confirmation, one reference
- Actual: 
- Evidence (screenshot file): 

## Defects
None found / (if found, use the template below)

### DEF-1: <title>
- Steps to reproduce:
  1. 
- Expected: 
- Actual: 
- Evidence: 
- Severity: 

## Notes on verification done during development
The app logic was smoke-checked in jsdom (totals ₹750/₹870, missing name, empty cart, repeat submits). This is not a browser test and does not replace the Playwright run above.
