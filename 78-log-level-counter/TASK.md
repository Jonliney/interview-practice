# 78. Log Level Counter

Node.js · Backend · Easy · 25 minutes

From the pack root, run `node 78-log-level-counter/src/report.ts 78-log-level-counter/fixtures/workshop.log`.

## Implement

1. Count lines starting with INFO, WARN, or ERROR followed by one space. Match levels exactly. Ignore blank lines and count unrecognized nonblank lines in unknown.
2. Handle LF and CRLF and a final line without a line break. Return { info, warn, error, unknown } with all fields present.

## Check your work

- The fixture has two INFO, one WARN, one ERROR, and one unknown line.
- An empty file reports four zero counts.

Discuss when a buffered read is sufficient and when streaming becomes useful.
