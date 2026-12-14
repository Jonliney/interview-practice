# 71. URL Slug Formatter

Node.js · Backend · Easy · 25 minutes

From the pack root, run `node 71-url-slug-formatter/src/report.ts ' Crème brûlée & Tea! '`.

## Implement

1. Trim and lowercase the input. Apply Unicode decomposition and remove combining marks before replacing runs of non-ASCII letters or digits with one hyphen.
2. Remove leading and trailing hyphens. Output { slug } as JSON, or a clear stderr error and a nonzero exit when the input cannot form a slug.

## Check your work

- The sample produces {"slug":"creme-brulee-tea"}. 'tea---time' produces tea-time.
- '!!!' and a missing argument take the error path.

Discuss what the ASCII-only URL convention means for non-Latin scripts.
