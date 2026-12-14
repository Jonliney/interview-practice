# 98. Duplicate Delivery Inbox

Node.js · Backend · Hard · 70 minutes

From the pack root, run `node 98-duplicate-delivery-inbox/src/server.ts`. Open <http://localhost:4428/inbox> while the server runs.

## Implement

1. Accept POST /inbox with { id, topic, units }. Validate nonblank strings and a non-negative integer units count; invalid input returns JSON 400.
2. Store the first delivery for an ID and add its units to the topic total exactly once, returning 201. An identical later delivery returns 200 with duplicate: true. A different valid payload with the same ID returns 409.
3. Keep GET /inbox and return { items, totals }. Treat concurrent valid deliveries atomically and compare semantic fields rather than JSON property order.

## Check your work

- Send one message twice with reordered JSON properties. One request creates it, the other reports a duplicate, and units are added once.
- Send two concurrent payloads with the same ID but different units. One is accepted and the other conflicts.

Discuss which parts would need a storage transaction in a multi-instance system.
