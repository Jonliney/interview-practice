# 30. Tip Split Calculator

React · Frontend · Easy · 25 minutes

Run `pnpm dev` from the pack root and open `/30-tip-split-calculator/`. Edit `30-tip-split-calculator/src/App.tsx`.

## Implement

1. Accept a bill amount with up to two decimal places, a whole tip percentage from 0 to 100, and a whole party size from 1 to 20.
2. Calculate the tip to the nearest cent, then split the total in integer cents. Show the base share and how many people pay one extra cent when there is a remainder.
3. Show an inline error for invalid input and hide the computed shares until the inputs are valid.

## Check your work

- A £10.00 bill with a 15% tip and a party of three gives two £3.83 shares and one £3.84 share.
- Zero guests and a fractional party size both show a validation error.

Discuss which values are derived and where rounding happens.
