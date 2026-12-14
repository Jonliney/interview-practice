import { createServer, type ServerResponse } from "node:http";

function sendJson(response: ServerResponse, status: number, body: unknown) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(body));
}

const server = createServer((request, response) => {
  const url = new URL(request.url ?? "/", "http://localhost");

  if (url.pathname === "/jobs") {
    if (request.method === "GET") {
      sendJson(response, 200, { items: [] });
      return;
    }
    if (request.method === "POST") {
      sendJson(response, 501, { error: "Job creation is not implemented" });
      return;
    }
  }

  sendJson(response, 404, { error: "Route not found" });
});

server.listen(4302, "localhost", () => {
  console.log("Job queue API listening at http://localhost:4302/jobs");
});
