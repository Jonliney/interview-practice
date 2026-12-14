import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";
import { runCli } from "../../src/nodeStarter.ts";

export async function importEvents(input: string, checkpoint?: string) {
  const lines = createInterface({ input: createReadStream(input), crlfDelay: Infinity });
  let records = 0;

  for await (const line of lines) {
    if (line.trim()) records++;
  }

  return { scanned: records, checkpoint: checkpoint ?? null };
}

if (import.meta.main) {
  await runCli(([input, checkpoint]) => {
    if (!input) throw new Error("Provide an event file.");
    return importEvents(input, checkpoint);
  });
}
