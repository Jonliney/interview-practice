import { runCli } from "../../src/nodeStarter.ts";

type Entry = { id: string; cents: number };

const internal: Entry[] = [
  { id: "a1", cents: 200 }, { id: "a2", cents: 950 }, { id: "a3", cents: 70 },
  { id: "a5", cents: 100 }, { id: "a5", cents: 120 },
];
const bank: Entry[] = [
  { id: "a1", cents: 200 }, { id: "a1", cents: 200 }, { id: "a2", cents: 900 },
  { id: "a4", cents: 30 }, { id: "a5", cents: 100 },
];

export function reconcile(left: readonly Entry[], right: readonly Entry[]) {
  return { internalRows: left.length, bankRows: right.length };
}

if (import.meta.main) await runCli(() => reconcile(internal, bank));
