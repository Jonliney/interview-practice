import { runCli } from "../../src/nodeStarter.ts";

export function sortVersions(versions: readonly string[]) {
  return [...versions].sort();
}

if (import.meta.main) await runCli(sortVersions);
