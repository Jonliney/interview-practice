import { sendJson, startApi } from "../../src/nodeStarter.ts";

const content = Buffer.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ");

startApi(4425, (request, response, url) => {
  if (request.method === "GET" && url.pathname === "/download") {
    response.writeHead(200, { "Content-Type": "application/octet-stream" });
    response.end(content);
    return;
  }

  sendJson(response, 404, { error: "Route not found" });
});
