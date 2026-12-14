# 22. Command Palette

React · Frontend · Medium · 40 minutes

Run `pnpm dev` from the pack root and open `/22-command-palette/`. The starter opens a native dialog and shows a fixed list of commands.

## Implement

1. Open with the trigger button, Ctrl+K, or Command+K. Focus the search field on open. Close on Escape or after executing a command, then return focus to the element that opened the palette, if it is still mounted.
2. Filter by a trimmed, case-insensitive substring of the command label or category. Give feedback when the list is empty. Start each open with an empty query.
3. Use Up and Down to move the active result and Enter to run it. Reset the active result to the first match when the query changes. Wrap at either end and keep the active result visible. Enter on an empty list does nothing.
4. Clicking a result executes the same command as Enter. A keyboard and screen reader user can identify the active option while typing.

## Check your work

- Typing `navigation` shows both navigation commands. Moving Down and pressing Enter updates the workspace status and closes the palette.
- Open the palette while the workspace notes field has focus. Escape restores focus to that field.
- Typing a phrase with zero matches clears the active option.

Discuss the interaction between the native dialog, list navigation, and text input.
