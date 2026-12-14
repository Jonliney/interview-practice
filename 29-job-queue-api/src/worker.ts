import { setTimeout } from "node:timers/promises";

export type Report = "daily" | "weekly";

export async function runReport(
  report: Report,
  attempt: number,
  failuresBeforeSuccess: number,
  signal: AbortSignal,
) {
  await setTimeout(250, undefined, { signal });

  if (attempt <= failuresBeforeSuccess) {
    throw new Error(`Report generation failed on attempt ${attempt}`);
  }

  return { report, rows: report === "daily" ? 24 : 168 };
}
