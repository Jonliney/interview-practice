# 55. Draft Preview Toggle

Next.js · Full stack · Medium · 45 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/55-draft-preview-toggle>. Edit `next-app/app/55-draft-preview-toggle/`.

## Implement

1. Use Server Actions to start and end preview by setting or deleting interview-preview on the server. Scope the cookie to this exercise branch and make it HTTP-only and same-site.
2. Read the cookie on the server and show the draft with a visible Preview label only when it is enabled. Mark the page appropriately for per-request rendering.
3. Make both buttons usable without loading a custom client component. The fixture is an illustrative preview with no account requirement.

## Check your work

- Enable preview, reload, and verify the draft remains visible in the same browser context.
- Open an incognito context and verify it sees published copy. End preview in the first context and reload.

Discuss how actual editorial preview access would be authorized separately from mode selection.
