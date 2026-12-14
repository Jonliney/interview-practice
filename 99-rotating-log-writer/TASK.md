# 99. Rotating Log Writer

Node.js · Backend · Hard · 70 minutes

From the pack root, run `node 99-rotating-log-writer/src/report.ts`.

## Implement

1. Write the supplied lines to active.log in a caller-provided disposable directory. End each line with LF and rotate before adding a line would make the active file exceed 16 UTF-8 bytes.
2. Keep only active.log and two backups, active.log.1 (most recent) and active.log.2. Shift and discard old files in order. Reject a single line larger than the byte limit without changing any files.
3. Serialize overlapping calls in one process so each accepted invocation's lines stay in order and rotation does not lose data. Without a directory, keep the documented command read-only.

## Check your work

- The four sample lines produce active.log containing “delta shipment”, active.log.1 containing “gamma”, and active.log.2 containing “alpha” and “bravo”.
- Try a multibyte line and verify rotation uses encoded bytes. Start two overlapping writes and check both ordered batches survive when they fit within retention.

Discuss what additional guarantees would be needed for several processes writing to the same directory.
