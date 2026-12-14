# 31. Character Limit Counter

React · Frontend · Easy · 25 minutes

Run `pnpm dev` from the pack root and open `/31-character-limit-counter/`. Edit `31-character-limit-counter/src/App.tsx`.

## Implement

1. Show characters used and remaining out of 24. Count Unicode code points so a surrogate-pair emoji counts as one.
2. Allow over-limit drafts and keep the input intact. Disable publishing when the trimmed draft is empty or the raw draft exceeds the limit.
3. Show a readable over-limit message. On publish, display the trimmed text and clear the draft and count.

## Check your work

- A single rocket emoji counts as one character. Pasting 25 ASCII characters leaves the draft intact and disables Publish.
- An input of three spaces counts as three characters and cannot be published.

Discuss how code points differ from grapheme clusters.
