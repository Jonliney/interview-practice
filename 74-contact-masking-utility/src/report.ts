import { runCli } from "../../src/nodeStarter.ts";

export function maskContact(input: string) {
  return { localLength: input.split("@")[0].length };
}

if (import.meta.main) await runCli(([input = ""]) => maskContact(input));
