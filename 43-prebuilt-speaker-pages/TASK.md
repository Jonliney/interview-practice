# 43. Prebuilt Speaker Pages

Next.js · Frontend · Easy · 25 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/43-prebuilt-speaker-pages>. Edit `next-app/app/43-prebuilt-speaker-pages/`.

## Implement

1. Generate static parameters for all speakers using the fixture IDs. Keep the existing dynamic route and render their bios.
2. Restrict the route to the generated IDs. Unknown speaker URLs should still return 404.
3. Verify the three URLs are generated in the production build.

## Check your work

- Build the Next.js app, then load /jun within this exercise. Jun's page is listed in the build output.
- A request for /nobody under the same route still returns 404.

Discuss when generating all parameter combinations at build time becomes impractical.
