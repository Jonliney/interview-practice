# 47. Product Compare Links

Next.js · Frontend · Easy · 25 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/47-product-compare-links>. Edit `next-app/app/47-product-compare-links/`.

## Implement

1. Read repeated compare parameters and show up to two known products in URL order. Ignore unknown values and duplicate IDs.
2. Generate Add or Remove links that reflect the current selection. With two selected, offer removal and disable adding a third.
3. Show a prompt when no products are selected. Keep the page renderable without client-side state.

## Check your work

- Open ?compare=birch&compare=unknown&compare=ash&compare=birch. The comparison shows Birch first and Ash second.
- Remove Birch and reload. Only Ash remains, and the URL reflects that.

Discuss why arrays of query values and stable ordering matter for a shared comparison.
