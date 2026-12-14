# 25. Release Catalog

Next.js · Frontend · Medium · 45 minutes

Run `pnpm --filter interview-next dev` from the pack root and open <http://localhost:3000/25-release-catalog>. Edit `next-app/app/25-release-catalog/`. The fixture loader simulates a slow server read.

## Implement

1. Filter by `q` (a trimmed, case-insensitive match on title or summary) and `channel` (`stable` or `beta`, with any other value meaning all channels). Apply both filters on the server.
2. Submit the filters to the URL so a copied URL, reload, and back or forward navigation restore the displayed controls and results. Clear filters in one action.
3. Stream a loading fallback around the results while the async data loads. Keep the heading and filter controls outside that boundary and usable.
4. Show matching releases newest first by date. Show an explicit empty-results state.

## Check your work

- Open `?q=export&channel=beta` and check that only “Scheduled exports” appears and both controls show the applied values.
- Change the channel, use Back, and verify that the previous selection and result return.
- Open `?q=zzzz` and confirm the controls remain available when no releases match.

Discuss the boundary between Server and Client Components, and how changing search parameters affects navigation and rendering.
