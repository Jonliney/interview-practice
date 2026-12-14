import { runCli } from "../../src/nodeStarter.ts";
import { checksum } from "./checksum.ts";

const jobs = [
  { id: "prime", size: 500_000 },
  { id: "small", size: 10_000 },
  { id: "large", size: 900_000 },
  { id: "medium", size: 250_000 },
];

if (import.meta.main) {
  await runCli(() => jobs.map(({ id, size }) => ({ id, checksum: checksum(size) })));
}
