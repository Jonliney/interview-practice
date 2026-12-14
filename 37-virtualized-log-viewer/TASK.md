# 37. Virtualized Log Viewer

React · Frontend · Hard · 70 minutes

Run `pnpm dev` from the pack root and open `/37-virtualized-log-viewer/`. Edit `37-virtualized-log-viewer/src/App.tsx`.

## Implement

1. Virtualize the 20,000 fixed-height rows, keeping their 32 px height and a six-row overscan on each side.
2. Preserve the full scrollbar range. Derive the window from scroll position and actual viewport height, including resize.
3. Add a severity filter. Reset scroll to the first filtered result when the filter changes. Show the severity per row and the total match count.
4. Add a Jump to latest button that scrolls to the last filtered item and keeps the viewport contents aligned.

## Check your work

- At the bottom, row 20,000 is visible and fewer than 40 row elements are mounted in a 320 px viewport.
- Changing the severity at the bottom resets to the first new result. Resize the viewport and check there are no blank gaps.

Discuss how you would adapt the window calculation for variable-height rows.
