# 45. Receipt Download

Next.js · Full stack · Easy · 25 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/45-receipt-download>. Edit `next-app/app/45-receipt-download/`.

## Implement

1. Implement GET on /download for this exercise. Send the fixture as UTF-8 plain text with Content-Disposition attachment and filename workshop-receipt.txt.
2. Return a JSON 404 for a missing or unknown order query value. Order identifiers are case-sensitive.
3. Keep the existing link working and set Cache-Control: no-store on the receipt response.

## Check your work

- Follow the receipt link, then inspect workshop-receipt.txt. It contains both the order number and the amount.
- Request the download path with ?order=unknown and inspect its 404 JSON response.

Discuss the browser behavior triggered by Content-Disposition.
