# 49. Accessible Guide Navigation

Next.js · Frontend · Easy · 25 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/49-accessible-guide-navigation>. Edit `next-app/app/49-accessible-guide-navigation/`.

## Implement

1. Add a shared navigation layout for Overview and Materials that uses Next.js links. Indicate the current page with aria-current=page on exactly one link.
2. Add a keyboard-accessible 'Skip to content' link before the navigation. It must move focus to the main content on both routes.
3. Preserve the two headings and support arriving at Materials directly.

## Check your work

- On either route press Tab once and activate Skip to content. Focus moves to the heading's containing main landmark.
- Navigate between Overview and Materials and verify that only the active route has aria-current.

Discuss how much of the navigation needs to run on the client to derive the current route.
