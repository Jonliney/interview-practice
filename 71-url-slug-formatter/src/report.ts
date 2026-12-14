import { runCli } from "../../src/nodeStarter.ts";

export function toSlug(input: string) {
  return input.trim();
}

if (import.meta.main) await runCli(([input = ""]) => ({ slug: toSlug(input) }));
