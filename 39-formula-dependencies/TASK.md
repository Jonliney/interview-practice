# 39. Formula Dependencies

React · Frontend · Hard · 70 minutes

Run `pnpm dev` from the pack root and open `/39-formula-dependencies/`. Edit `39-formula-dependencies/src/App.tsx`.

## Implement

1. Support integer literals or formulas in the form =A1+B2, allowing spaces and references to any of the four editable cells.
2. Recompute dependent cells after edits through arbitrary chains. Display a clear error for invalid expressions and unknown references.
3. Detect cycles, including self-reference. Mark affected cells and their dependents while continuing to evaluate independent cells.
4. Recompute when a cycle is broken. Keep the raw input separate from the displayed result.

## Check your work

- With the initial values, B2 evaluates to 12. Changing A1 to 4 updates B1 to 7 and B2 to 14.
- Setting A1 to =B1+A2 creates a cycle. A2 still evaluates to 3, and editing A1 back to 3 clears the cycle.

Discuss how memoization within an evaluation pass changes the complexity.
