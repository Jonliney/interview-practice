import { readFile } from "node:fs/promises";
import { runCli } from "../../src/nodeStarter.ts";

export function countLevels(text: string) {
  return { rows: text.split(/\r?\n/).length };
}

if (import.meta.main) {
  await runCli(async ([file]) => {
    if (!file) throw new Error("Provide a log file path.");
    return countLevels(await readFile(file, "utf8"));
  });
}
