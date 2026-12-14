# 94. Shipment Event Replay

Node.js · Backend · Hard · 70 minutes

From the pack root, run `node 94-shipment-event-replay/src/report.ts`.

## Implement

1. Order events by ascending sequence, then replay them. Identical duplicate event IDs count once. A conflicting duplicate event ID or a sequence shared by different IDs fails the replay.
2. Track each shipment through created → packed → sent. An invalid transition is recorded as a rejected event and must leave that shipment unchanged.
3. Return { shipments, rejected } with shipments sorted by ID and rejected event IDs in processed sequence order. Preserve source input.

## Check your work

- The shuffled fixture finishes with s1 sent, s2 created, and e5 rejected.
- Add a conflicting copy of e2 and verify that no partial report is emitted.

Discuss what would happen if a long-running projection received a late event before its current checkpoint.
