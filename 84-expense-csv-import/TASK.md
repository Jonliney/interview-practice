# 84. Expense CSV Import

Node.js · Backend · Medium · 45 minutes

From the pack root, run `node 84-expense-csv-import/src/report.ts 84-expense-csv-import/fixtures/expenses.csv`.

## Implement

1. Read a UTF-8 CSV with header id,category,cents and support commas and doubled quotes inside quoted fields, including quoted line breaks. Handle LF and CRLF.
2. Reject malformed CSV syntax as a file error. For syntactically valid data rows, collect row-indexed errors for the wrong column count, blank fields, non-integer cents, or a duplicate accepted ID.
3. Return { accepted, errors, totalCents } with accepted rows in input order and numeric cents. Invalid rows do not contribute to the sum.

## Check your work

- The fixture accepts three rows, returns one error, and totals 1850 cents.
- The category containing a comma stays one field, and a doubled quote becomes one literal quote.

Discuss why splitting on comma or line break alone gives incorrect rows.
