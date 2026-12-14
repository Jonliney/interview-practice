# 69. Workshop Invite Expiry

Next.js · Full stack · Hard · 70 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/69-workshop-invite-expiry>. Edit `next-app/app/69-workshop-invite-expiry/`.

## Implement

1. Implement POST /api accepting a code and display name. Use the process-local fixture and compute expiry from the server clock. Validate the name before claiming.
2. Return 201 for the first valid claim, 404 for unknown codes, 410 at or after expiry, and 409 for a previously claimed code. A live code can only succeed once under concurrent requests.
3. Give the form distinct messages for invalid, expired, and previously claimed codes. Keep the name editable when an attempt fails.
4. Make time injectable or otherwise deterministic for tests of the exact expiry boundary.

## Check your work

- Claim woodwork-live before its fixture expires, and repeat it with a different name. Only the first claim returns 201.
- Claim woodwork-expired and check for 410. Submit two valid claims at once against a fresh live fixture and check there is exactly one success.

Discuss where expiry and compare-and-update logic would move in a multi-instance service.
