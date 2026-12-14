# 60. Forecast Cache Refresh

Next.js · Full stack · Medium · 45 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/60-forecast-cache-refresh>. Edit `next-app/app/60-forecast-cache-refresh/`.

## Implement

1. Cache the deterministic server read by city for up to 30 seconds. Requests for a different city must get a separate value.
2. Add a server-side Refresh action that invalidates only the selected city's cache and shows the new reading on that submission.
3. Use the fixture's sequence number to demonstrate cache hits. Validate the requested city against the provided two-city list.

## Check your work

- Load Glasgow twice within 30 seconds; its reading number is unchanged. Load Leeds and get a separate reading.
- Refresh Glasgow and verify only Glasgow's reading number changes. A Leeds request within its original window sees its previous value.

Discuss the distinction between stale-while-revalidate and immediately expiring a cached read.
