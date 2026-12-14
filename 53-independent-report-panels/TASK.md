# 53. Independent Report Panels

Next.js · Frontend · Medium · 45 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/53-independent-report-panels>. Edit `next-app/app/53-independent-report-panels/`.

## Implement

1. Move revenue and returns into independent async components with separate Suspense fallbacks.
2. Start their reads concurrently and stream the heading immediately. The faster revenue panel should appear while returns is still loading.
3. Make the fallbacks identifiable and keep the documented labels and fixture values.

## Check your work

- On a fresh request, 'Operations reports' appears before either result, 'Revenue: £820' appears next, and 'Returns: 3' arrives last.
- Use a production server or network tooling to distinguish streaming from the total time to receive both reports.

Discuss why one top-level await can prevent a nested Suspense fallback from streaming.
