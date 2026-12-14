# 96. Streaming Top Scores

Node.js · Backend · Hard · 70 minutes

From the pack root, run `node 96-streaming-top-scores/src/report.ts 96-streaming-top-scores/fixtures/scores.ndjson 3`.

## Implement

1. Stream NDJSON scores { id, score } and keep the top K rows by descending finite score, breaking ties by earlier input line.
2. Use memory O(K) and no full input sort. Output the selected rows in final rank order; when K exceeds row count return all valid rows.
3. Fail on invalid JSON, blank IDs, or non-finite scores. Validate K as an integer from 1 to 1000.

## Check your work

- The sample returns fern, oak, then moss. For K=1 it returns only fern.
- Generate many tied entries. The earliest K ties are selected without retaining the remainder.

Discuss how you would change the memory bound if IDs were repeated and only the best score per ID counted.
