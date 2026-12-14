# 66. Feature Rollout Simulator

Next.js · Full stack · Hard · 70 minutes

Run `pnpm --filter interview-next dev` and open <http://localhost:3000/66-feature-rollout-simulator>. Edit `next-app/app/66-feature-rollout-simulator/`.

## Implement

1. Implement POST /api with { flag, percentage, subjects }. Accept only non-blank flag names, whole percentages 0 to 100, and 1–100 non-blank identifiers.
2. Use a deterministic hash of an unambiguous (flag, subject) pair to assign a bucket from 0 to 9999. Enable buckets below percentage × 100. Preserve the input order while deduplicating identifiers.
3. Return { assignments: [{ subject, bucket, enabled }] } or a JSON 400. Make the form show the result and validation errors without treating the simulator as a persisted launch tool.
4. Demonstrate that increasing a flag's rollout percentage never disables an existing enabled subject.

## Check your work

- Run the same flag and inputs twice, in a different subject order. Each subject keeps the same bucket.
- At 0% none are enabled, at 100% everyone is enabled, and 30% enabled subjects remain enabled at 60%.

Discuss why hashing by a stable identifier avoids per-request assignment drift.
