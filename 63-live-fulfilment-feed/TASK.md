# 63. Live Fulfilment Feed

Next.js · Full stack · Hard · 70 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/63-live-fulfilment-feed>. Edit `next-app/app/63-live-fulfilment-feed/`.

## Implement

1. Return a text/event-stream from GET /events. Emit the fixture every 350 ms, with monotonically increasing IDs and JSON data. Close cleanly after the last entry.
2. On a valid Last-Event-ID header, start strictly after that ID. Missing or invalid cursors start at the beginning. Release the timer when the request disconnects or the stream closes.
3. Connect the client with EventSource, append events in order without duplicate IDs, and close the connection after all four events arrive. Show a connection status and clean up on unmount.

## Check your work

- Open the page and watch four entries arrive progressively. The final entry is Delivered and the client stops reconnecting.
- Reconnect with Last-Event-ID: 2 and confirm only events 3 and 4 arrive. Navigate away mid-stream and verify the timer stops.

Discuss what would change if the replay history were finite and the client was offline for hours.
