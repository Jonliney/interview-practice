# 88. Negotiated Report Compression

Node.js · Backend · Medium · 45 minutes

From the pack root, run `node 88-negotiated-report-compression/src/server.ts`. Open <http://localhost:4418/report> while the server runs.

## Implement

1. Stream the report as UTF-8 text. Negotiate gzip when explicitly accepted with positive quality, or when accepted through a positive wildcard with no explicit gzip token.
2. An absent header or explicit gzip;q=0 falls back to identity. Set Content-Encoding only for gzip and include Vary: Accept-Encoding on both responses.
3. Use a streaming gzip pipeline and stop upstream work when the response closes. Decompressed bytes must equal the identity body.

## Check your work

- Compare ordinary GET and a gzip request. The decoded bodies are identical.
- Send Accept-Encoding: gzip;q=0, *;q=1 and confirm no gzip encoding is used.

Discuss what changes if the server needs to return 406 for an explicitly unacceptable identity response.
