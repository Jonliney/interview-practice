import { readFile } from "node:fs/promises";
import { runCli } from "../../src/nodeStarter.ts";

export function importExpenses(csv: string) {
  return { preview: csv.slice(0, 100) };
}

if (import.meta.main) {
  await runCli(async ([file]) => {
    if (!file) throw new Error("Provide an expense CSV file.");
    return importExpenses(await readFile(file, "utf8"));
  });
}
