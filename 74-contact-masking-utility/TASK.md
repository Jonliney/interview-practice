# 74. Contact Masking Utility

Node.js · Backend · Easy · 25 minutes

From the pack root, run `node 74-contact-masking-utility/src/report.ts 'ada@workshop.example'`.

## Implement

1. Accept a demonstration email with one @, a nonempty local part, and a nonempty domain. Trim outer whitespace, and reject whitespace inside either part.
2. Preserve the first Unicode code point of the local part and replace each remaining code point with *. A one-code-point local part should be fully masked.
3. Output { masked } and use a nonzero exit with a generic message for malformed input.

## Check your work

- The sample outputs a**@workshop.example. For a@workshop.example the result is *@workshop.example.
- An input with two @ characters fails without echoing the original value.

Discuss why masking is weaker than anonymization.
