# 97. Worker Thread Pool

Node.js · Backend · Hard · 70 minutes

From the pack root, run `node 97-worker-thread-pool/src/report.ts`.

## Implement

1. Replace the serial runner with a reusable pool of two worker threads. Dispatch queued jobs in input order while returning results in input order regardless of completion order.
2. Use the supplied worker message protocol and keep at most one active job per worker. Handle unexpected worker errors or exits by rejecting affected and pending work and terminating the remaining workers.
3. Terminate the pool after the caller is done so the CLI exits cleanly. Avoid leaving pending promises or worker listeners behind.

## Check your work

- Running the fixture returns the same checksums and order as the serial starter, and instrumentation shows no more than two active jobs.
- Make one worker throw while jobs remain. The CLI fails with a nonzero exit instead of hanging.

Discuss when worker overhead would outweigh the benefit of concurrency.
