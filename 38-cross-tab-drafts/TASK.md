# 38. Cross-tab Drafts

React · Frontend · Hard · 70 minutes

Run `pnpm dev` from the pack root and open `/38-cross-tab-drafts/`. Edit `38-cross-tab-drafts/src/App.tsx`.

## Implement

1. Persist a note document with a monotonically increasing version under interview-draft. Track the saved base revision separately from local edits.
2. Automatically apply a newer saved note from another tab while clean. While dirty, preserve the draft and show the incoming note and a conflict message.
3. Offer Use saved version and Keep my draft. The latter keeps local text editable and acknowledges the incoming base. Check the latest saved revision again before committing.
4. Recover from missing or malformed storage, synchronize with storage events, and unregister listeners on unmount. Cover sequential conflicting edits across two tabs.

## Check your work

- Make an unsaved change in tab A and save a different note in tab B. Tab A keeps both texts visible and does not overwrite tab B.
- Choose Keep my draft in tab A, save, and verify a clean tab B receives the new text.

Discuss the limits of localStorage when two writes truly occur at the same time.
