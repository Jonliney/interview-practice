# 57. Ticket Pagination

Next.js · Frontend · Medium · 45 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/57-ticket-pagination>. Edit `next-app/app/57-ticket-pagination/`.

## Implement

1. Render five tickets per page with an optional status=closed/open filter. Use ascending ID order, apply the filter first, and keep page and status in links.
2. Parse page as a positive integer and clamp it to the available range. Repeated or malformed page inputs use 1. Status changes reset to page 1.
3. Show the current page and total page count. Disable boundary navigation and show an empty state for a zero-result fixture.

## Check your work

- With ?status=open&page=2, the first ticket displayed is #11. A refresh gives the same page.
- With ?status=closed&page=999, the last closed page is selected and Next is unavailable.

Discuss when to switch from page numbers to cursor pagination.
