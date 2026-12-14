# 61. Document Revision Conflicts

Next.js · Full stack · Hard · 70 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/61-document-revision-conflicts>. Edit `next-app/app/61-document-revision-conflicts/`.

## Implement

1. Load the document via GET, then submit { text, revision } to PUT /api. A valid edit with the current revision increments it and returns the updated document.
2. Reject a stale revision with 409 and the current document. A blank or over-500-character trimmed text returns 400. Ensure a revision check and write are atomic in the provided single-process store.
3. When a tab gets a conflict, preserve its draft and show the newer server version. Offer Load server copy and Keep editing against latest; never write silently during conflict handling.

## Check your work

- Open two tabs at revision 1. Save in the first, then send a different edit from the second. Exactly one write advances revision 1 to 2.
- The second tab can keep its draft and explicitly resubmit against revision 2.

Discuss how the atomic check would move into a database transaction.
