# 24. Help Center

Next.js · Frontend · Easy · 30 minutes

Run `pnpm --filter interview-next dev` from the pack root and open <http://localhost:3000/24-help-center>. The starter is in `next-app/app/24-help-center/`. The index already lists three local articles.

## Implement

1. Link each article title to `/24-help-center/articles/<slug>` using Next.js navigation.
2. Add an App Router dynamic page that reads its slug on the server and renders the matching article title and body. Include a link back to the article index.
3. For an unknown slug, use the framework's not-found handling and provide a custom message with a way back to the index.

## Check your work

- Click “Export your invoices,” reload its URL directly, and check that the same article appears.
- Visit `/24-help-center/articles/unknown` and navigate back to the list from the not-found UI.

Discuss why the article page can stay a Server Component and how you would add per-article metadata.
