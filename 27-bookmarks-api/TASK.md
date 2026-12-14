# 27. Bookmarks API

Node.js · Backend · Easy · 30 minutes

Run `node 27-bookmarks-api/src/server.ts` from the pack root. The starter listens on port 4301 and serves the full fixture list at <http://localhost:4301/bookmarks>.

## Implement

1. Support optional `tag` and `q` query parameters on `GET /bookmarks`. Trim both and match case-insensitively. The tag must equal one complete tag and the query must be a substring of the title. Apply both together and preserve fixture order. Missing or blank parameters add no filter.
2. Add `GET /bookmarks/:id`. Return `200` with the bookmark or `404` with `{ "error": "Bookmark not found" }`. Treat IDs as case-sensitive.
3. Return `400` with a JSON error when either known query parameter is repeated. Return `405` and `Allow: GET` for unsupported methods on a known route. Unknown paths still return `404`.
4. Keep the list response in the shape `{ "items": [...] }`, including an empty array for zero matches. Set a JSON content type on every response.

## Check your work

- `curl 'http://localhost:4301/bookmarks?tag=WEB&q=router'` returns only `b2`.
- `curl -i 'http://localhost:4301/bookmarks?q=a&q=b'` returns `400`.
- `curl -i -X POST http://localhost:4301/bookmarks/b2` returns `405` with `Allow: GET`.

Discuss how you would test URL parsing, routes, and status codes independently of the fixture.
