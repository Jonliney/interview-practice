# 72. Duration Parser

Node.js · Backend · Easy · 25 minutes

From the pack root, run `node 72-duration-parser/src/report.ts '1h 20m 5s'`.

## Implement

1. Parse one or more non-negative integer quantities with suffix h, m, or s. Accept optional spaces, require units in descending order, and allow each unit at most once.
2. Return { seconds } for a valid duration. Reject empty or malformed input and values whose total seconds are outside the safe integer range.

## Check your work

- The sample gives 4805 and '90m' gives 5400.
- '1m2h', '1h1h', and '2.5h' fail with no JSON report.

Discuss why a partial match should not silently accept trailing input.
