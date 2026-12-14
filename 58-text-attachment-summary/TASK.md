# 58. Text Attachment Summary

Next.js · Full stack · Medium · 45 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/58-text-attachment-summary>. Edit `next-app/app/58-text-attachment-summary/`.

## Implement

1. Submit a multipart form to the existing route handler. Accept exactly one file named attachment whose filename ends in .txt and whose size is 1–4096 bytes.
2. Report { name, bytes, lines } as JSON on success. Count LF or CRLF-delimited lines; a single final newline terminates the last line.
3. Return JSON 400 for invalid or missing input and keep the form usable after an error. Display the successful summary or a readable failure in the client.

## Check your work

- Upload a two-line .txt file with a final newline. The summary reports 2 lines and the file's byte length.
- A 4,097-byte file and a filename ending in .png are rejected.

Discuss how a production upload limit would account for request parsing and early size checks.
