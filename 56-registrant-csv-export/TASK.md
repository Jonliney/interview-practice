# 56. Registrant CSV Export

Next.js · Full stack · Medium · 45 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/56-registrant-csv-export>. Edit `next-app/app/56-registrant-csv-export/`.

## Implement

1. Implement GET /export and return a downloadable UTF-8 CSV with header id,name,day. Escape commas, quotes, and line breaks using CSV quoting and doubled quotes.
2. Accept an optional exact YYYY-MM-DD day. Invalid calendar dates return a JSON 400; a valid day with no registrations returns a header-only CSV.
3. Preserve fixture order. Use CRLF record separators and keep a final record separator.

## Check your work

- Download the 2026-04-16 export and verify the name Kim, Jules round-trips as one field.
- The 2026-02-30 query returns 400. A valid date with no matches yields a CSV with only its header.

Discuss what you would change to export a million rows without materializing the whole file.
