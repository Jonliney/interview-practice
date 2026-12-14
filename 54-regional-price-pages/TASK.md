# 54. Regional Price Pages

Next.js · Frontend · Medium · 45 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/54-regional-price-pages>. Edit `next-app/app/54-regional-price-pages/`.

## Implement

1. Accept only gb and fr as route segments. Show a 404 for an unknown region instead of falling back silently.
2. Use the corresponding locale and currency to format each pre-priced item. Add a region switcher that preserves the product ID.
3. Keep the index links valid and handle unknown product IDs independently of region validation.

## Check your work

- Visit /fr/stand under the exercise. The product is formatted as EUR under fr-FR; the switcher goes to /gb/stand.
- Both /unknown/stand and /gb/unknown return 404.

Discuss why selecting a pre-priced regional offer differs from currency conversion.
