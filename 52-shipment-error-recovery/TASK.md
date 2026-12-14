# 52. Shipment Error Recovery

Next.js · Frontend · Medium · 45 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/52-shipment-error-recovery>. Edit `next-app/app/52-shipment-error-recovery/`.

## Implement

1. Give this route segment a client error boundary with a recovery action. Avoid exposing internal error messages.
2. Keep lookup by ID working on direct requests, and distinguish an unknown shipment using notFound().
3. Use the provided one-shot failure selector ?fail=1. A recovery action on that URL should retry and eventually display the shipment.

## Check your work

- Open /track/s1?fail=1 from the exercise. An error state appears on the first render, and the recovery action eventually displays 'Preparing'.
- Open /track/unknown. The not-found screen appears; an outage retry is only shown for an actual loader error.

Discuss how you would distinguish expected errors from exceptions that should reach an error boundary.
