import { runCli } from "../../src/nodeStarter.ts";

type Notice = { id: string; recipient: string; at: string };

const notices: Notice[] = [
  { id: "e1", recipient: "north", at: "2026-06-02T09:14:00Z" },
  { id: "e2", recipient: "south", at: "2026-06-02T09:15:00Z" },
  { id: "e3", recipient: "north", at: "2026-06-02T09:15:00Z" },
  { id: "e1", recipient: "north", at: "2026-06-02T09:14:00Z" },
];

export function buildDigests(events: readonly Notice[]) {
  return { events: events.length };
}

if (import.meta.main) await runCli(() => buildDigests(notices));
