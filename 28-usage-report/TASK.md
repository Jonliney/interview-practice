# 28. Usage Report

Node.js · Backend · Medium · 45 minutes

Run `node 28-usage-report/src/report.ts 28-usage-report/fixtures/events.ndjson` from the pack root. The starter reads the whole file and reports a line count. Replace that implementation with a streaming rollup.

## Implement

1. Read the file incrementally as newline-delimited JSON (NDJSON). Accept LF and CRLF, including a final line without a newline. Ignore blank or whitespace-only lines.
2. Accept objects of shape `{ timestamp, service, requests }` containing a valid ISO 8601 UTC timestamp ending in `Z`, a non-blank service string, and a non-negative integer request count. Count malformed JSON and invalid records in `invalidLines`, then continue.
3. Group the valid records by UTC day (`YYYY-MM-DD`) and trimmed service name. Sum requests and produce `{ rows, invalidLines }`. Each row has `{ day, service, requests }`. Sort the rows by day, then by service name using ascending string order. Keep memory proportional to the number of groups.
4. Write only the JSON report to stdout. Missing arguments or file read failures should write a clear error to stderr and exit nonzero.

## Check your work

The fixture should yield these rows in order and report two invalid lines.

| Day | Service | Requests |
| --- | --- | ---: |
| 2026-05-01 | api | 14 |
| 2026-05-01 | worker | 3 |
| 2026-05-02 | api | 7 |

Try a blank file, a path that does not exist, and a fixture with no final newline. Discuss how your implementation handles file errors and what sets its memory bound.
