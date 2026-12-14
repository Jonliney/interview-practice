# 50. Public Article Sitemap

Next.js · Frontend · Easy · 25 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/50-public-article-sitemap>. Edit `next-app/app/50-public-article-sitemap/`.

## Implement

1. Add a sitemap.ts in this route segment using Next.js's MetadataRoute.Sitemap type. Use the illustrative base https://notes.example and the exercise path.
2. Include the article index and all public article URLs. Exclude draft items and use each public article's updated date for lastModified.
3. Derive the entries from articles.ts so new public articles appear without maintaining a second list.

## Check your work

- Load /sitemap.xml under this exercise. It lists the index, studio-notes, and spring-recap.
- Verify that draft-outline does not appear and spring-recap has a lastmod date of 2026-04-12.

Discuss how stale sitemap metadata would affect discovery.
