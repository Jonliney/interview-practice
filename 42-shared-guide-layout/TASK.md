# 42. Shared Guide Layout

Next.js · Frontend · Easy · 25 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/42-shared-guide-layout>. Edit `next-app/app/42-shared-guide-layout/`.

## Implement

1. Create a layout around the guide index and installation route. Move the two links into its navigation landmark.
2. Mount the provided client checklist in that layout so its checked state survives client navigation between the two routes.
3. Keep one main landmark and a distinct h1 on both pages.

## Check your work

- Check 'Read the setup notes', follow Install, and return through Overview. It stays checked.
- A full reload resets the checklist, which lives only in the running layout.

Discuss which parts are mounted again on client navigation within and across layouts.
