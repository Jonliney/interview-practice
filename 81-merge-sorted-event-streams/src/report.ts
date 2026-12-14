import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";

export function lines(path: string) {
  return createInterface({ input: createReadStream(path), crlfDelay: Infinity });
}

if (import.meta.main) {
  const [left, right] = process.argv.slice(2);

  if (!left || !right) {
    console.error("Provide left and right event files.");
    process.exitCode = 1;
  } else {
    try {
      for await (const line of lines(left)) console.log(line);
    } catch (error) {
      console.error(error instanceof Error ? error.message : String(error));
      process.exitCode = 1;
    }
  }
}
