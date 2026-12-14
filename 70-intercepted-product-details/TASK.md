# 70. Intercepted Product Details

Next.js · Frontend · Hard · 70 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/70-intercepted-product-details>. Edit `next-app/app/70-intercepted-product-details/`.

## Implement

1. Use a parallel slot and an intercepted route to show a product detail modal when opening an item from the list. The listing should remain visible underneath.
2. Keep full-page rendering for direct visits and reloads at the same detail URL. Supply defaults for unmatched slots, and preserve existing 404 behavior.
3. Close with Escape and a visible Close button. Support Back and Forward, and return keyboard focus to the product link when closing from the list.

## Check your work

- Click Oak shelf from the list. The address becomes its detail URL and the modal opens. Back closes it and Forward reopens it.
- Reload or paste the detail URL into a new tab. It renders as a standalone page without an empty modal slot.

Discuss why navigation history and intercepted rendering need to share the canonical detail URL.
