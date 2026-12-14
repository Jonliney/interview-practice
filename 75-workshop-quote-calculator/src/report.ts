import { runCli } from "../../src/nodeStarter.ts";

const items = { bench: 2499, stool: 1590, shelf: 1990 };

export function quote(id: string, units: string, discount: string) {
  return { id, units, discount, available: Object.keys(items) };
}

if (import.meta.main) {
  await runCli(([id = "", units = "", discount = "0"]) => quote(id, units, discount));
}
