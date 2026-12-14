import { runCli } from "../../src/nodeStarter.ts";

export function parseDuration(input: string) {
  return { raw: input };
}

if (import.meta.main) await runCli(([input = ""]) => parseDuration(input));
