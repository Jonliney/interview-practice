# 83. Markdown Link Inventory

Node.js · Backend · Medium · 45 minutes

From the pack root, run `node 83-markdown-link-inventory/src/report.ts 83-markdown-link-inventory/fixtures/guide.md`.

## Implement

1. Extract inline links in the simplified syntax [label](target), allowing no nested brackets or parentheses, and report their one-based source line.
2. Skip images, inline backtick code and fenced blocks opened by three backticks. Keep only relative .md targets, including optional fragments, and support multiple links per line.
3. Return records { label, target, line } in source order without opening any link targets.

## Check your work

- The fixture returns Install on line 3, API on line 3, and Checklist on line 12.
- The image, HTTPS link, inline example, and fenced example are excluded.

Discuss where this deliberately limited parser should hand off to a Markdown AST parser.
