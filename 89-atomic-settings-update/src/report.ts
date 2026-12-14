import { readFile } from "node:fs/promises";
import { runCli } from "../../src/nodeStarter.ts";

export async function updateSettings(path: string, theme: string, write: boolean) {
  const current: unknown = JSON.parse(await readFile(path, "utf8"));
  return { current, requestedTheme: theme, writeRequested: write };
}

if (import.meta.main) {
  await runCli(async ([path, theme, mode]) => {
    if (!path || !theme) throw new Error("Provide a settings file and a theme.");
    return updateSettings(path, theme, mode === "--write");
  });
}
