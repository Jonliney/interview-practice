import { runCli } from "../../src/nodeStarter.ts";

type CheckIn = { session: string; attendee: string };

const checkIns: CheckIn[] = [
  { session: "writing", attendee: "lee" },
  { session: "design", attendee: "lee" },
  { session: "design", attendee: "sam" },
  { session: "design", attendee: "lee" },
  { session: "writing", attendee: "flo" },
];

export function rollup(records: readonly CheckIn[]) {
  return { totalRecords: records.length };
}

if (import.meta.main) await runCli(() => rollup(checkIns));
