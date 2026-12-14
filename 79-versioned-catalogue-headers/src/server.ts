import { sendJson, startApi } from "../../src/nodeStarter.ts";

const catalogue = [{ id: "c1", title: "Woodwork basics" }, { id: "c2", title: "Drawing practice" }];
const sunsetAt = new Date("2027-05-01T00:00:00Z");
const baseline = catalogue.map(({ title }) => title);

startApi(4409, (request, response, url) => {
  if (request.method === "GET" && url.pathname === "/v1/catalogue") {
    sendJson(response, 200, baseline);
    return;
  }

  sendJson(response, 404, { error: "Route not found" });
});
