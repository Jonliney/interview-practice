# 79. Versioned Catalogue Headers

Node.js · Backend · Easy · 25 minutes

From the pack root, run `node 79-versioned-catalogue-headers/src/server.ts`. Open <http://localhost:4409/v1/catalogue> while the server runs.

## Implement

1. Support GET /v1/catalogue and GET /v2/catalogue with their fixture shapes. Both routes return 200 and JSON.
2. Set X-API-Version to the appropriate number. On v1 add a Sunset header using the provided UTC timestamp formatted as an HTTP date and a Link header pointing to v2 with rel=successor-version.
3. Only v1 carries the sunset and replacement link. Keep the existing 404 behavior for every other path.

## Check your work

- Compare the response headers from both URLs. Only v1 includes the successor link and date.
- The v2 body keeps item IDs, while v1 still returns an array of titles.

Discuss what a client can do after learning that a response version is being retired.
