# 65. Marketplace Facet Counts

Next.js · Frontend · Hard · 70 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/65-marketplace-facet-counts>. Edit `next-app/app/65-marketplace-facet-counts/`.

## Implement

1. Accept repeated material and color query parameters, ignoring duplicates and unknown values. Match any selection within a facet and all active facets across the product.
2. Calculate each facet's option count after applying only the other facet. Keep selected zero-count options removable.
3. Make toggles update the URL without losing the other facet. The result set and counts must render on the server and survive Back and direct navigation.
4. Keep fixture order and provide an empty state with a single clear-filters control.

## Check your work

- With ?material=wood&color=blue, only Birch tray appears. The Material counts are wood 1 and metal 1. The Color counts are blue 1 and red 1.
- Under ?material=metal&color=red, the selected red filter remains available to remove even though no items match.

Discuss how to compute facet counts efficiently when filtering moves into a search service.
