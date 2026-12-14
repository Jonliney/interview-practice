import { runCli } from "../../src/nodeStarter.ts";

export function createReader<T>(load: (key: string) => T, _now: () => number) {
  return load;
}

if (import.meta.main) {
  await runCli(() => {
    let now = 0;
    let reads = 0;
    const read = createReader((key) => ({ key, sequence: ++reads }), () => now);
    const first = read("alpha");
    now = 999;
    const beforeExpiry = read("alpha");
    now = 1000;
    const afterExpiry = read("alpha");
    return [first, beforeExpiry, afterExpiry, read("beta")];
  });
}
