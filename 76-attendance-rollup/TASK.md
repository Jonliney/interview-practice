# 76. Attendance Rollup

Node.js · Backend · Easy · 25 minutes

From the pack root, run `node 76-attendance-rollup/src/report.ts`.

## Implement

1. Group check-ins by session. Count each attendee once per session, even if a retry repeated the same record.
2. Return session rows containing { session, attendees } sorted by session in ascending string order.
3. Keep the fixture immutable and support empty input by returning an empty list.

## Check your work

- The fixture reports two attendees for design and two for writing.
- Removing every check-in returns an empty list. An attendee in both sessions is counted in each.

Discuss which lookup structure makes duplicate detection straightforward.
