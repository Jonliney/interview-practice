# 75. Workshop Quote Calculator

Node.js · Backend · Easy · 25 minutes

From the pack root, run `node 75-workshop-quote-calculator/src/report.ts bench 3 10`.

## Implement

1. Accept a product ID, units from 1 to 20, and an optional whole discount percentage from 0 to 50. Validate the product against the fixture.
2. Return { subtotalCents, discountCents, totalCents }. Compute the subtotal before applying the discount and round the discount to the nearest cent.

## Check your work

- The sample returns subtotalCents 7497, discountCents 750, and totalCents 6747.
- Unknown product IDs and fractional units fail with nonzero exits.

Discuss why rounding a discount per item can differ from rounding on the subtotal.
