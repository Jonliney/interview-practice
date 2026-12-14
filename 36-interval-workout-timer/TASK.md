# 36. Interval Workout Timer

React · Frontend · Medium · 45 minutes

Run `pnpm dev` from the pack root and open `/36-interval-workout-timer/`. Edit `36-interval-workout-timer/src/App.tsx`.

## Implement

1. Start, pause, resume, and reset the three intervals. Automatically transition to the next interval and stop at the end.
2. Compute remaining time from timestamps so slow callbacks or a background tab do not extend phases. Update the screen at least once per second while running.
3. Pause freezes the displayed remaining time. Reset returns to the first interval, stopped. Clean up scheduled work on unmount.

## Check your work

- Jump the clock by 11 seconds immediately after Start. The display shows the last interval with four seconds remaining.
- Pause for several seconds, resume, and confirm the pause time is excluded.

Discuss which clock and scheduler you would inject for deterministic tests.
