# 86. Conditional Catalogue Requests

Node.js · Backend · Medium · 45 minutes

From the pack root, run `node 86-conditional-catalogue-requests/src/server.ts`. Open <http://localhost:4416/items> while the server runs.

## Implement

1. Serialize the GET /items response consistently and derive a quoted ETag from the exact response bytes. Keep the same validator until the body changes.
2. With If-None-Match matching the tag, return bodyless 304 and the validator. Support a comma-separated list, weak matches, and wildcard *. Other requests return 200 with the body and validator.
3. Use Cache-Control: no-cache on both response paths so a cached client must revalidate.

## Check your work

- Send GET, then repeat with the returned ETag in If-None-Match. The second response is 304 with no body.
- Change an item's title in the fixture and restart. The previous validator receives 200 with the new body.

Discuss the distinction between a weak representation match and comparing bytes.
