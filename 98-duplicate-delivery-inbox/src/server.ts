import { sendJson, startApi } from "../../src/nodeStarter.ts";

const baseline = { items: [], totals: {} };

startApi(4428, (request, response, url) => {
  if (url.pathname === "/inbox" && request.method === "GET") {
    sendJson(response, 200, baseline);
    return;
  }
  if (url.pathname === "/inbox" && request.method === "POST") {
    sendJson(response, 501, { error: "Delivery intake not implemented" });
    return;
  }

  sendJson(response, 404, { error: "Route not found" });
});
