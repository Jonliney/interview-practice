import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";
import { runCli } from "../../src/nodeStarter.ts";

export async function topScores(file: string, limit: string) {
  const lines = createInterface({ input: createReadStream(file), crlfDelay: Infinity });
  let seen = 0;

  for await (const _line of lines) seen++;

  return { seen, requested: limit };
}

if (import.meta.main) {
  await runCli(([file, limit]) => {
    if (!file || !limit) throw new Error("Provide a score file and K.");
    return topScores(file, limit);
  });
}
