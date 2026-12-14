# 35. Playlist Reorder

React · Frontend · Medium · 45 minutes

Run `pnpm dev` from the pack root and open `/35-playlist-reorder/`. Edit `35-playlist-reorder/src/App.tsx`.

## Implement

1. Move a track one position up or down without mutating the previous array. Provide buttons and Alt+Up/Down while one of a track's controls has focus.
2. Preserve focus on the moved track or its remaining enabled control. Disable moves beyond the boundaries and announce its new position.
3. Implement Undo for the most recent move. No move or a boundary attempt leaves existing undo history untouched.

## Check your work

- Move Coastline above Signal and verify that the same track remains operable from the keyboard.
- Attempt another move past the first position and undo. The original order returns.

Discuss why stable IDs matter when the DOM order changes.
