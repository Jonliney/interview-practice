# 44. Locale Date Preview

Next.js · Frontend · Easy · 25 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/44-locale-date-preview>. Edit `next-app/app/44-locale-date-preview/`.

## Implement

1. Read lang from the page search parameters. Accept en-GB, en-US, and fr-FR. Use en-GB when missing, repeated, or unrecognized.
2. Format the fixture date with Intl.DateTimeFormat using dateStyle 'long' and timeZone 'UTC'. Keep the machine-readable time element.
3. Make locale links preserve the route and set the lang parameter.

## Check your work

- For 2026-06-04 the date is '4 June 2026' in en-GB and 'June 4, 2026' in en-US.
- With ?lang=unknown, the page still loads and uses en-GB.

Discuss how using a fixed timezone avoids environment-dependent day changes.
