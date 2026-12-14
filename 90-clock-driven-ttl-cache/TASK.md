# 90. Clock-driven TTL Cache

Node.js · Backend · Medium · 45 minutes

From the pack root, run `node 90-clock-driven-ttl-cache/src/report.ts`.

## Implement

1. Wrap the supplied loader in a per-key cache with a 1000 ms TTL measured from insert. A hit must not extend expiry. An entry expires exactly at its deadline.
2. Use the injected clock in the fixture. Accept cached falsy values, do not cache an exception, and add per-key invalidation.
3. Return the sample array of reads, preserving output order. Expose enough behavior to test expiry without sleeping.

## Check your work

- A repeated read at t=999 returns the original sequence. The same read at t=1000 gets a new sequence.
- Invalidating beta does not evict alpha. Cache an empty string and confirm it is treated as a hit.

Discuss how caching asynchronous loaders would change when an entry's TTL begins.
