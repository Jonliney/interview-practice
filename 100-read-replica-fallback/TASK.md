# 100. Read Replica Fallback

Node.js · Backend · Hard · 70 minutes

From the pack root, run `node 100-read-replica-fallback/src/server.ts`. Open <http://localhost:4430/report> while the server runs.

## Implement

1. Support one mode=normal|slow|failure selector. Read from the primary first. Give it at most 100 ms and start the replica only on primary timeout or failure.
2. Use one 250 ms total deadline. Cancel unfinished work, avoid starting the replica after the deadline, and return JSON 503 if both paths fail or the budget expires.
3. On success return { source, value }. Keep both fixture reads injectable or observable and ensure timers and abort listeners are cleaned up.

## Check your work

- Normal reports the primary with no replica call. Slow aborts the primary and returns the replica result.
- Make both fake reads exceed the remaining budget. Confirm 503 at the overall deadline and no unfinished work running afterward.

Discuss which failure conditions should trigger a fallback and when stale replica data is acceptable.
