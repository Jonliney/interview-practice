# 64. Dashboard Partial Failures

Next.js · Frontend · Hard · 70 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/64-dashboard-partial-failures>. Edit `next-app/app/64-dashboard-partial-failures/`.

## Implement

1. Render each panel with independent loading and error states. Start both server reads concurrently and preserve the successful panel when its sibling fails.
2. Use ?fail=1 to force the slow inventory read to fail on its first call after restart. Provide a panel retry without remounting or rereading the successful revenue panel.
3. Instrument read counts or expose a sequence number so the retry scope can be verified. Keep the resettable fixture and readable errors local to the exercise.

## Check your work

- Open ?fail=1 after restart. Revenue still shows £720; inventory shows a readable error and retry.
- Retry inventory. It shows 18 items; revenue still shows the original read count.

Discuss why a single Promise.all and route-level recovery can be too coarse.
