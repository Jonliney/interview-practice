# 51. Server Action Feedback

Next.js · Full stack · Medium · 45 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/51-server-action-feedback>. Edit `next-app/app/51-server-action-feedback/`.

## Implement

1. Use the provided Server Action as the form's submission boundary. Validate a trimmed summary of 5–80 characters and a category of product or support on the server.
2. Return field errors for invalid submissions, preserve the input, and keep the in-memory inbox unchanged.
3. Insert accepted feedback into the provided in-memory inbox and show a confirmation. Reflect accepted feedback in the list without a full page reload.

## Check your work

- A four-character summary produces a field error and no new entry.
- Submit a valid Support item. A new entry appears immediately and the form shows confirmation.

Discuss how you'd evolve the action and in-memory inbox for multiple server instances.
