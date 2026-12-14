# 33. Rating Picker

React · Frontend · Easy · 25 minutes

Run `pnpm dev` from the pack root and open `/33-rating-picker/`. Edit `33-rating-picker/src/App.tsx`.

## Implement

1. Build a group of five mutually exclusive radio choices labelled 1 to 5. Support native arrow keys and a visible focus indicator.
2. Save the selected rating and show it separately. Disable Save until the draft differs from the saved value.
3. Reset the draft to the last saved rating. The initial saved rating is 3.

## Check your work

- Select 4 with a keyboard and save. Select 5 and reset; the current and saved ratings both return to 4.
- Toggling back to the saved option without saving disables Save again.

Discuss why the draft and the saved rating have different lifetimes.
