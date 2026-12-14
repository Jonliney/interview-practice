import { runCli } from "../../src/nodeStarter.ts";

type ShipmentEvent = { id: string; seq: number; shipment: string; kind: "created" | "packed" | "sent" };

const events: ShipmentEvent[] = [
  { id: "e3", seq: 3, shipment: "s1", kind: "sent" },
  { id: "e1", seq: 1, shipment: "s1", kind: "created" },
  { id: "e5", seq: 5, shipment: "s2", kind: "sent" },
  { id: "e2", seq: 2, shipment: "s1", kind: "packed" },
  { id: "e4", seq: 4, shipment: "s2", kind: "created" },
  { id: "e2", seq: 2, shipment: "s1", kind: "packed" },
];

export function replay(input: readonly ShipmentEvent[]) {
  return input.map(({ id }) => id);
}

if (import.meta.main) await runCli(() => replay(events));
