import { sendJson, startApi } from "../../src/nodeStarter.ts";

import { setTimeout as delay } from "node:timers/promises";

async function readPrimary(mode: string, signal?: AbortSignal) {
  await delay(mode === "slow" ? 400 : 40, undefined, { signal });
  if (mode === "failure") throw new Error("Fixture primary failure");
  return "Weekly summary";
}

async function readReplica(signal?: AbortSignal) {
  await delay(60, undefined, { signal });
  return "Weekly summary";
}

startApi(4430, async (request, response, url) => {
  if (request.method === "GET" && url.pathname === "/report") {
    const mode = url.searchParams.get("mode") ?? "normal";
    try {
      sendJson(response, 200, { source: "primary", value: await readPrimary(mode) });
    } catch {
      sendJson(response, 503, { error: "Report unavailable" });
    }
    return;
  }

  sendJson(response, 404, { error: "Route not found" });
});
