import { sendJson, startApi } from "../../src/nodeStarter.ts";

const orders = [
  { id: "o1", createdAt: "2026-01-08T12:00:00Z" },
  { id: "o2", createdAt: "2026-01-08T12:00:00Z" },
  { id: "o3", createdAt: "2026-01-09T12:00:00Z" },
  { id: "o4", createdAt: "2026-01-09T12:00:00Z" },
  { id: "o5", createdAt: "2026-01-10T12:00:00Z" },
  { id: "o6", createdAt: "2026-01-10T12:00:00Z" },
];
const baseline = { items: orders, nextCursor: null };

startApi(4417, (request, response, url) => {
  if (request.method === "GET" && url.pathname === "/orders") {
    sendJson(response, 200, baseline);
    return;
  }

  sendJson(response, 404, { error: "Route not found" });
});
