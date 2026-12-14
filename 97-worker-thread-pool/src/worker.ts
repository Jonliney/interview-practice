import { parentPort } from "node:worker_threads";
import { checksum } from "./checksum.ts";

const port = parentPort;
if (!port) throw new Error("Launch this module as a worker.");

port.on("message", ({ id, size }: { id: string; size: number }) => {
  port.postMessage({ id, checksum: checksum(size) });
});
