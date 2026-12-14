# 46. Legacy Reading List Redirects

Next.js · Frontend · Easy · 25 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/46-legacy-reading-list-redirects>. Edit `next-app/app/46-legacy-reading-list-redirects/`.

## Implement

1. Redirect the existing /old-library page to the index using an App Router server redirect.
2. Map one exact shelf=history or shelf=science value to section with the same value. Discard unsupported, repeated, or unrelated parameters.
3. Read section at the destination and indicate the selected shelf. Use All books as the default.

## Check your work

- Visit /old-library?shelf=science&utm_source=test under this exercise. The destination ends with ?section=science and shows Science.
- Visit /old-library?shelf=unknown. The destination has no query and shows All books.

Discuss when you would choose a permanent HTTP redirect for a legacy URL.
