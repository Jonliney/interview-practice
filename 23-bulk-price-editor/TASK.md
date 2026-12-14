# 23. Bulk Price Editor

React · Frontend · Hard · 60 minutes

Run `pnpm dev` from the pack root and open `/23-bulk-price-editor/`. The three editable columns are currently independent plain text inputs.

## Implement

1. When a cell has focus, paste tab-separated rows starting at that cell. Accept LF or CRLF line endings and a single final newline. A one-cell paste uses the same rules as a block paste.
2. Validate the entire paste before changing the grid. Accept rectangular blocks that fit within the editable cells. After trimming, each value must be a non-negative decimal with up to two fractional digits and be at most 9,999.99. Reject empty cells, jagged rows, and out-of-bounds pastes. Show the reason and, where applicable, the first invalid cell's product and column.
3. Each successful paste is one undoable operation. A manual edit commits on blur or Enter and is also one operation. Invalid manual edits restore the previous value and show an error. An invalid or unchanged operation leaves history intact. A new change after Undo clears Redo.
4. Wire the Undo and Redo buttons and disable each when its history is empty. Keep native Tab movement between cells and retain the active cell after a paste.

## Check your work

- Paste `12.50<TAB>11.10<NEWLINE>8.00<TAB>7.25` into the first Retail field. Four cells update. One Undo reverses all four.
- Starting that same block in the rightmost column, or putting an invalid value in its final cell, changes zero committed cells.
- Undo a paste, commit a manual edit, and check that Redo is unavailable.

Discuss modeling edit transactions independently from input drafts and keeping monetary values exact.
