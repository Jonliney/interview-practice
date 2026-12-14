import { runCli } from "../../src/nodeStarter.ts";

const entries = ["alpha", "bravo", "gamma", "delta shipment"];
const byteLimit = 16;

export async function appendLines(directory: string, lines: readonly string[]) {
  return { directory, plannedBytes: lines.map((line) => Buffer.byteLength(line) + 1) };
}

if (import.meta.main) {
  await runCli(([directory]) =>
    directory ? appendLines(directory, entries) : { entries, byteLimit },
  );
}
