# 85. Notification Digest Windows

Node.js · Backend · Medium · 45 minutes

From the pack root, run `node 85-notification-digest-windows/src/report.ts`.

## Implement

1. Group events by recipient and fixed 15-minute UTC windows aligned to the hour. Treat the opening boundary as inclusive and the closing boundary as exclusive.
2. Emit one row per recipient and window with { recipient, startsAt, ids }. Order digest rows by window then recipient; order IDs by timestamp then original input order.
3. Ignore a later duplicate event ID globally. Reject invalid timestamps without emitting a partial report. Support an empty fixture.

## Check your work

- The 09:14 event goes into the 09:00 window. The 09:15 event goes into the 09:15 window.
- The repeat of e1 does not create a second digest entry.

Discuss how fixed windows differ from batching fifteen minutes after each person's first event.
