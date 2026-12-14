# 80. Dependency Status API

Node.js · Backend · Easy · 25 minutes

From the pack root, run `node 80-dependency-status-api/src/server.ts`. Open <http://localhost:4410/status> while the server runs.

## Implement

1. Accept one scenario of normal or incident, defaulting to normal. Unknown or repeated scenarios return a JSON 400.
2. Return { status, dependencies }. The status is down if any critical dependency is unavailable, degraded if only noncritical dependencies are unavailable, and healthy otherwise.
3. Use 503 for down and 200 for healthy or degraded. Include the individual fixture dependency names and their availability.

## Check your work

- The default normal scenario returns healthy and 200. Incident returns down and 503.
- Set only the optional preview service to unavailable in the fixture and confirm degraded uses 200.

Discuss why health for traffic routing can differ from status shown to operators.
