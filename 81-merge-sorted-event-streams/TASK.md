# 81. Merge Sorted Event Streams

Node.js · Backend · Medium · 45 minutes

From the pack root, run `node 81-merge-sorted-event-streams/src/report.ts 81-merge-sorted-event-streams/fixtures/left.log 81-merge-sorted-event-streams/fixtures/right.log`.

## Implement

1. Read both files incrementally. Each row is an integer timestamp, a tab, and a label. Files are already sorted by timestamp and may be empty.
2. Merge by ascending timestamp. If both heads share a timestamp, emit the left row first and preserve source order within each file.
3. Write lines incrementally with backpressure, keeping at most one parsed head from each source. Report invalid rows to stderr and exit nonzero; already emitted lines may remain.

## Check your work

- The fixture emits labels start, enqueue, sync, flush, then finish.
- An empty right file yields the left file in order. Use large generated files to check memory remains bounded.

Discuss how to merge more than two streams and how to handle a failure after partial output.
