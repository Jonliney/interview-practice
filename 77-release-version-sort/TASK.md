# 77. Release Version Sort

Node.js · Backend · Easy · 25 minutes

From the pack root, run `node 77-release-version-sort/src/report.ts 1.10.0 1.2.0 2.0.0 1.2.1`.

## Implement

1. Validate versions in strict major.minor.patch notation using safe non-negative integers. Disallow leading zeroes except for 0, and reject suffixes.
2. Return all input versions sorted ascending by their numeric major, minor, then patch tuple. Preserve duplicates and keep the input unchanged.

## Check your work

- The sample sorts to 1.2.0, 1.2.1, 1.10.0, 2.0.0.
- Try 01.2.0 and 1.2.0-beta. Each causes the command to fail.

Discuss which parts of semantic versioning this narrower exercise deliberately omits.
