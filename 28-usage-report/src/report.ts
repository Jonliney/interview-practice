import { readFile } from "node:fs/promises";

export async function buildReport(file: string) {
  const input = await readFile(file, "utf8");
  return { lines: input.trimEnd().split(/\r?\n/).length };
}

if (import.meta.main) {
  const file = process.argv[2];

  try {
    if (!file) throw new Error("Provide a path to an NDJSON file.");
    console.log(JSON.stringify(await buildReport(file)));
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  }
}
