# 87. Orders Cursor API

Node.js · Backend · Medium · 45 minutes

From the pack root, run `node 87-orders-cursor-api/src/server.ts`. Open <http://localhost:4417/orders> while the server runs.

## Implement

1. List newest orders first using createdAt then descending ID as the total order. Default limit to 3 and accept whole limits 1–10.
2. Return { items, nextCursor }. Encode the final item's sort key as an opaque cursor. Decode and validate incoming cursors, returning JSON 400 for malformed inputs.
3. Subsequent pages start strictly after the encoded sort key. A newly inserted newer order must never shift or duplicate an item on already-started pagination.

## Check your work

- The first page contains o6, o5, o4. Following nextCursor yields o3, o2, o1 even if a newer row was inserted.
- A mangled cursor returns 400 and the final page returns nextCursor: null.

Discuss why cursor order needs a tie-breaker and when a cursor should be signed in a real API.
