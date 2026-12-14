import { sendJson, startApi } from "../../src/nodeStarter.ts";

const report = Array.from({ length: 200 }, (_, index) => "Workshop row " + (index + 1));

startApi(4418, (request, response, url) => {
  if (request.method === "GET" && url.pathname === "/report") {
    response.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    response.end(report.join(String.fromCharCode(10)));
    return;
  }

  sendJson(response, 404, { error: "Route not found" });
});
