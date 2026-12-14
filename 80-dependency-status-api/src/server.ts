import { sendJson, startApi } from "../../src/nodeStarter.ts";

const scenarios = {
  normal: [
    { name: "catalogue", critical: true, available: true },
    { name: "previews", critical: false, available: true },
  ],
  incident: [
    { name: "catalogue", critical: true, available: false },
    { name: "previews", critical: false, available: false },
  ],
};
const baseline = { status: "unknown", dependencies: scenarios.normal };

startApi(4410, (request, response, url) => {
  if (request.method === "GET" && url.pathname === "/status") {
    sendJson(response, 200, baseline);
    return;
  }

  sendJson(response, 404, { error: "Route not found" });
});
