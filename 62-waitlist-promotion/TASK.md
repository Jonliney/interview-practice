# 62. Waitlist Promotion

Next.js · Full stack · Hard · 70 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/62-waitlist-promotion>. Edit `next-app/app/62-waitlist-promotion/`.

## Implement

1. Implement POST /api with { name, action } where action is join or leave and names are trimmed and matched case-insensitively.
2. A join takes an open confirmed seat or appends to the waitlist. Disallow duplicate active registrations. Leaving the confirmed list promotes the oldest waitlisted entry atomically.
3. Return current confirmed and waitlist state after a mutation. Return 400 for malformed requests, 404 for an absent registration on leave, and 409 for a duplicate join.
4. Connect the form and render the two updated lists, pending feedback, and any errors. Keep the selected name editable.

## Check your work

- Leave Sam when Kai and Ren are waiting. Kai becomes confirmed and Ren remains first on the waitlist.
- Two requests for the final seat cannot push confirmed count above the capacity of two.

Discuss how you'd enforce capacity and queue order in a multi-worker deployment.
