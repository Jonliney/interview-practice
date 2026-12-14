import { runCli } from "../../src/nodeStarter.ts";

type Step = { id: string; dependsOn: string[] };

const steps: Step[] = [
  { id: "deploy", dependsOn: ["bundle"] },
  { id: "css", dependsOn: ["prepare"] },
  { id: "prepare", dependsOn: [] },
  { id: "js", dependsOn: ["prepare"] },
  { id: "bundle", dependsOn: ["css", "js"] },
];

export function planBuild(input: readonly Step[]) {
  return input.map(({ id }) => id);
}

if (import.meta.main) await runCli(() => planBuild(steps));
