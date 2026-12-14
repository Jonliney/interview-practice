# 95. Byte Range Downloads

Node.js · Backend · Hard · 70 minutes

From the pack root, run `node 95-byte-range-downloads/src/server.ts`. Open <http://localhost:4425/download> while the server runs.

## Implement

1. Serve the provided Buffer. GET without Range returns 200 with the entire body, Content-Length, and Accept-Ranges: bytes.
2. Implement single ranges in start-end, start-, and -suffixLength forms. Clamp an oversized end to the final byte. Return 206 with the exact byte slice, Content-Range and its Content-Length.
3. For this exercise, return bodyless 416 and Content-Range: bytes */26 for malformed, multiple, or unsatisfiable ranges. Treat HEAD as metadata-only for the full response, ignoring Range.

## Check your work

- Range: bytes=2-5 returns CDEF and Content-Range: bytes 2-5/26.
- Range: bytes=-3 returns XYZ; bytes=26- and bytes=4-2 return 416. HEAD returns no bytes.

Discuss why HTTP byte ranges cannot be calculated from JavaScript string indices for arbitrary UTF-8 text.
