# 41. Profile Page Metadata

Next.js · Frontend · Easy · 25 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/41-profile-page-metadata>. Edit `next-app/app/41-profile-page-metadata/`.

## Implement

1. Add route metadata for each dynamic profile using the existing profile fixture. Use '<name> | Staff Directory' as the title and the bio as the description.
2. Set the Open Graph title and description to the same values. Keep metadata on the server and use the existing notFound behavior for unknown profiles.

## Check your work

- Open Ada's profile directly and inspect the title, description, and Open Graph tags in the HTML.
- Navigate to Mina through the index. The document title changes even though both profiles share a route.

Discuss how metadata inside an App Router route differs from rendering a title in the page body.
