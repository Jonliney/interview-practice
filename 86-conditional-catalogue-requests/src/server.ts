import { sendJson, startApi } from "../../src/nodeStarter.ts";

const baseline = {
  items: [{ id: "g1", title: "Design handbook" }, { id: "g2", title: "Material handbook" }],
};

startApi(4416, (request, response, url) => {
  if (request.method === "GET" && url.pathname === "/items") {
    sendJson(response, 200, baseline);
    return;
  }

  sendJson(response, 404, { error: "Route not found" });
});
