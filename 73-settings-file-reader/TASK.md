# 73. Settings File Reader

Node.js · Backend · Easy · 25 minutes

From the pack root, run `node 73-settings-file-reader/src/report.ts 73-settings-file-reader/fixtures/settings.conf`.

## Implement

1. Parse KEY=VALUE lines, trimming key and value. Ignore blank lines and lines whose first non-whitespace character is #.
2. Read PORT as an integer from 1024 to 65535 and MODE as development or production. Defaults are 3000 and development. Ignore unknown keys.
3. Reject malformed lines and duplicate recognized keys with a line-numbered error. Print only { port, mode } on success.

## Check your work

- The supplied file produces port 4200 and mode production.
- PORT=hello and two PORT assignments fail; a file containing only a comment uses both defaults.

Discuss whether a real settings format should allow escaping or inline comments.
