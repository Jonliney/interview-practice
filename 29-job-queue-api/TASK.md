# 29. Job Queue API

Node.js · Backend · Hard · 75 minutes

Run `node 29-job-queue-api/src/server.ts` from the pack root. The starter listens on port 4302 and includes a deterministic mock report worker in `src/worker.ts`. Keep queues in memory for this exercise.

## Implement

1. Accept `POST /jobs` with JSON `{ "report": "daily" | "weekly", "failuresBeforeSuccess": 0 }`. The optional failure count defaults to 0 and may be an integer from 0 to 3. Return `400` with a JSON error for invalid input. Return `202` immediately with `{ id }` for a valid job.
2. Run up to two attempts concurrently. Start ready jobs in FIFO order by when they entered the ready queue. Expose `id`, `report`, `status`, and the number of attempts started as `attempts` in `GET /jobs` (inside `{ items }`) and `GET /jobs/:id` (the job object). Unknown IDs return `404`.
3. Track `queued`, `running`, `retrying`, `succeeded`, `failed`, and `cancelled`. Retry a failed attempt after 100 ms, then 200 ms after the next failure, up to three attempts total. Return each retry to the end of the ready queue. A backoff timer leaves the worker slot free. Save the worker result or the final error on completion.
4. Support `DELETE /jobs/:id`. Return `204` for queued, retrying, running, or already cancelled jobs. Mark the job cancelled, clear pending retries, and pass an abort signal through to running work. Free the worker slot when the worker settles, and prevent late worker events from overwriting cancelled state. Return `409` for succeeded or failed jobs and `404` for unknown IDs.

## Check your work

- Enqueue four jobs. At most two attempts run at once, and later ready jobs can run while an earlier one waits for a retry.
- A report with `failuresBeforeSuccess: 2` succeeds on attempt three. A report with `failuresBeforeSuccess: 3` fails after exactly three attempts.
- Cancel one running job and one retrying job. Their states remain cancelled and other jobs make progress.

Demonstrate concurrency and cancellation with an automated test or deterministic worker instrumentation. Discuss how the queue would recover from a process restart.
