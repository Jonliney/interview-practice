# 91. Ledger Reconciliation

Node.js · Backend · Hard · 70 minutes

From the pack root, run `node 91-ledger-reconciliation/src/report.ts`.

## Implement

1. Reconcile the two fixture feeds by transaction ID. Amounts are signed integer cents. Identical duplicates within one feed count once.
2. A transaction is matched when both feeds agree on amount, mismatched when both have one different amount, and missing when it is present in only one feed. Conflicting duplicate amounts within either feed go into a conflicts list instead.
3. Return { matched, mismatched, onlyInternal, onlyBank, conflicts, netDifferenceCents }. Sort each list by ID, retain relevant cents on each record, and compute internal minus bank total excluding conflicts.
4. Reject records with a blank ID or an amount outside the safe integer range. Avoid repeated linear searches over a feed.

## Check your work

- For the fixture, a1 matches, a2 differs by 50, a3 is internal-only, a4 is bank-only, and a5 is a conflict. The net difference is 90 cents.
- Reordering either feed leaves the report identical.

Discuss how you would reconcile data where the feeds do not share a stable transaction ID.
