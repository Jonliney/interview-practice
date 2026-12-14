# 59. Workshop Print View

Next.js · Frontend · Medium · 45 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/59-workshop-print-view>. Edit `next-app/app/59-workshop-print-view/`.

## Implement

1. Give the regular view and checklist a shared workspace navigation through a route group. Keep the printable URL stable and outside that layout.
2. Share the supplied checklist data between both checklist views. Keep workspace navigation and the Print button out of actual paper output.
3. Use the existing client PrintButton only in the printable view; the rest of that page should remain a Server Component.

## Check your work

- Navigate from Workspace to Checklist and then Printable checklist. The printable route has no workspace navigation.
- Open the browser print preview. It shows the checklist items and heading, and excludes the Print button.

Discuss how an organizational route group can affect layouts without changing public URLs.
