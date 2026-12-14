# 93. Coalesced Catalogue Reads

Node.js · Backend · Hard · 70 minutes

From the pack root, run `node 93-coalesced-catalogue-reads/src/server.ts`. Open <http://localhost:4423/item?key=oak> while the server runs.

## Implement

1. Read GET /item?key=oak|pine|flaky using loadItem. Reject missing, repeated, or unknown keys with JSON 400. The flaky fixture's first load fails.
2. Coalesce concurrent cache misses per key into one in-flight promise. Cache successful results for 2 seconds after resolution and clear failed in-flight work so a subsequent request can retry.
3. Return JSON 503 for a load failure and preserve the shared sequence number in successful responses. A slow key must not block an unrelated key.

## Check your work

- Fire five simultaneous oak requests. They all return the same load number, and one loader call runs.
- Flaky fails on the first concurrent batch. A subsequent request reloads successfully rather than receiving a permanently cached rejection.

Discuss whether cancelling one waiter should cancel a load shared by other callers.
