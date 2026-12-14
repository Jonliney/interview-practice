# 92. Resumable Event Import

Node.js · Backend · Hard · 70 minutes

From the pack root, run `node 92-resumable-event-import/src/report.ts 92-resumable-event-import/fixtures/events.ndjson`.

## Implement

1. Stream immutable NDJSON input containing { lane, units } records. Aggregate numeric units by lane and keep the one-based count of committed records.
2. With an optional second argument pointing to a disposable checkpoint file, persist the counts and aggregates together using atomic replacement after each valid record. Resume by skipping the already committed prefix.
3. Add a test-only stop-after control (for example, --stop-after=2) that exits after committing exactly that many records on a fresh run. Restart must produce the same final report as a clean run.
4. Malformed records stop the import without advancing the checkpoint past that record. Treat a checkpoint as belonging to one unchanged input file; reject a known mismatched input.

## Check your work

- Stop a fresh fixture import after two records, then resume. Final totals are north 13 and south 4, with four committed records.
- Run again with the completed checkpoint; no record is counted twice.

Discuss why committing a counter and its corresponding checkpoint independently is unsafe.
