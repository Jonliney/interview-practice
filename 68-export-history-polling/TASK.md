# 68. Export History Polling

Next.js · Full stack · Hard · 70 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/68-export-history-polling>. Edit `next-app/app/68-export-history-polling/`.

## Implement

1. Connect the client to POST /api to start an export and GET /api to read jobs. Use the fixture delays to move a job from pending to ready or failed without an external worker.
2. Poll while jobs are pending and the tab is visible. Stop when all jobs are terminal, the tab is hidden, or the component unmounts. Prevent overlapping reads and stale results.
3. Let the user select a job and show its details. While polling, preserve the selection by ID. A ready job exposes an attachment download; a failed job offers a fresh retry.
4. Keep Start export usable after failures and represent pending status independently for each job.

## Check your work

- Start Revenue and Returns exports in quick succession. Select the slower job while polling and confirm the selection stays put when the other finishes.
- Hide the tab and confirm polling pauses. Refocus the tab and confirm pending state catches up.

Discuss how you would enforce cross-process worker state and recover after restarts.
