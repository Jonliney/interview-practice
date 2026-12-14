# 82. Build Dependency Planner

Node.js · Backend · Medium · 45 minutes

From the pack root, run `node 82-build-dependency-planner/src/report.ts`.

## Implement

1. Order the tasks so every dependency appears before its dependent. If several tasks are ready, choose the one appearing earliest in the original fixture.
2. Reject duplicate task IDs, missing dependency IDs, and cycles. Report an actionable error without a partial plan.
3. Expose the ordering function for tests and keep the input unchanged.

## Check your work

- The fixture order is prepare, css, js, bundle, deploy.
- Make prepare depend on deploy and check that a cycle is reported.

Discuss how the tie rule affects the data structure for ready tasks.
