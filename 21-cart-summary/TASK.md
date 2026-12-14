# 21. Cart Summary

React · Frontend · Easy · 25 minutes

Run `pnpm dev` from the pack root and open `/21-cart-summary/`. Edit `src/App.tsx` in this exercise.

## Implement

1. Increase and decrease each item's quantity independently. Quantities range from 1 to 5. Disable the corresponding button at either limit.
2. Keep the existing remove action working. When the cart is empty, show an empty-cart message and zero totals.
3. Show the total item count, each line total, and the subtotal. Store money in integer cents and format it as GBP for display. Derive totals from the current cart.
4. Give each quantity button an accessible name that identifies the item it changes.

## Check your work

- The starter cart contains four units and totals £33.75. Adding a notebook changes it to five units and £46.25.
- Rapid clicks respect the quantity limit. Removing a line immediately updates the item count and subtotal.

Discuss which values need state and which can be calculated during rendering.
