# 67. Survey Publish Snapshot

Next.js · Full stack · Hard · 70 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/67-survey-publish-snapshot>. Edit `next-app/app/67-survey-publish-snapshot/`.

## Implement

1. Edit a local draft with ordered questions and choices, and preserve their IDs when reordered or renamed. A survey must have 1–10 nonblank questions and 2–5 distinct nonblank choices per question.
2. Add a POST /api operation to validate and publish a deep snapshot in the in-memory store. Return 201 with a new revision and the snapshot, or 400 with actionable validation details.
3. GET /api should return the most recent published revision, independently of the current client draft. Subsequent draft changes and invalid submissions must leave it intact.
4. Display draft and published revision separately and preserve the candidate's input after validation errors.

## Check your work

- Publish 'Which day?' with Monday and Wednesday. Rename Wednesday in the draft and check that GET still returns Wednesday.
- Submit a draft with duplicate choices, then check that the published revision has not advanced.

Discuss why revision snapshots need immutable ownership across nested structures.
