# 40. Timeline Range Selection

React · Frontend · Hard · 70 minutes

Run `pnpm dev` from the pack root and open `/40-timeline-range-selection/`. Edit `40-timeline-range-selection/src/App.tsx`.

## Implement

1. Select an inclusive range of slots by pressing and dragging with a pointer. Normalize reverse drags and clip the current endpoint to the first or last slot when dragging outside.
2. Make the timeline operable with Left/Right, Home/End, and Shift+Left/Right. Unmodified movement starts a new one-slot range. Shift keeps a stable anchor.
3. Use pointer capture or equivalent cleanup to handle release outside the timeline. On pointer cancellation or Escape during a drag, restore the prior committed range.
4. Expose the active slot and the selected range accessibly, and keep focus visible.

## Check your work

- Drag from 10:30 back to 09:30. The summary reads 09:30 to 10:30 inclusive.
- Drag beyond the right edge and release. The endpoint is 12:30, and moving the pointer after release changes nothing.

Discuss how you distinguish a committed selection from a gesture in progress.
