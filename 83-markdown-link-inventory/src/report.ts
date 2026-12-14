import { readFile } from "node:fs/promises";
import { runCli } from "../../src/nodeStarter.ts";

export function inventory(text: string) {
  return { characters: text.length };
}

if (import.meta.main) {
  await runCli(async ([file]) => {
    if (!file) throw new Error("Provide a Markdown path.");
    return inventory(await readFile(file, "utf8"));
  });
}
