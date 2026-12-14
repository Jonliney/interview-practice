# 26. Inventory Reservations

Next.js + Node.js · Full stack · Hard · 75 minutes

Run `pnpm --filter interview-next dev` from the pack root and open <http://localhost:3000/26-inventory-reservations>. Edit `next-app/app/26-inventory-reservations/`. The client reads stock from `GET /26-inventory-reservations/api`, and the same Next.js route handler has a stub for `POST`. The starter runs in a single Node.js process and memory resets on restart.

## Implement the server

- Accept JSON `{ sku, quantity }` and a non-empty `Idempotency-Key` header on `POST`. Return `400` for a missing key, invalid JSON, or a quantity that is not a positive integer, and `404` for an unknown SKU.
- Return `201` with `{ reservationId, sku, quantity, remaining }` after one atomic reservation. Return `409` with `{ error, remaining }` when stock is insufficient. Concurrent requests with different keys must never oversell.
- For a successful reservation, save the request and response under its key. Replaying the same SKU and quantity returns the original `201` response without reducing stock again. A successful key reused with different input returns `409` with `{ error }`. Perform the replay check before inspecting current stock.

## Implement the client

- Submit the form to the route handler. Display pending, success, validation, stock conflict, and network-error states while keeping relevant input values.
- Reuse the same key to retry an unchanged submission after a network failure. Give a new attempt a fresh key when the input changes or the prior attempt receives a response.
- When a reservation succeeds or stock has changed, refresh the displayed stock from GET. A replay response describes the original reservation and can contain a now-stale stock count.

## Check your work

- With a fresh process, send two concurrent requests for both lamps using different keys. One returns `201`, the other `409`, and the next GET shows zero lamps.
- Replay the successful request after stock reaches zero. Its reservation ID and response stay the same. Reuse the key with a different quantity and check for `409`.
- Simulate an ambiguous network failure, then retry from the form. Check that a successful first attempt is never counted twice.

Discuss where the atomicity and idempotency guarantees would live with a database and multiple server instances.
