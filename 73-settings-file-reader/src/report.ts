import { readFile } from "node:fs/promises";
import { runCli } from "../../src/nodeStarter.ts";

export function parseSettings(text: string) {
  return { bytes: Buffer.byteLength(text) };
}

if (import.meta.main) {
  await runCli(async ([file]) => {
    if (!file) throw new Error("Provide a settings path.");
    return parseSettings(await readFile(file, "utf8"));
  });
}
