import { createServer, type ServerResponse } from "node:http";

const bookmarks = [
  { id: "b1", title: "React state guide", url: "https://react.dev/learn", tags: ["react", "web"] },
  { id: "b2", title: "App Router guide", url: "https://nextjs.org/docs/app", tags: ["nextjs", "web"] },
  { id: "b3", title: "Node.js stream reference", url: "https://nodejs.org/api/stream.html", tags: ["node", "backend"] },
];

function sendJson(response: ServerResponse, status: number, body: unknown) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(body));
}

const server = createServer((request, response) => {
  const url = new URL(request.url ?? "/", "http://localhost");

  if (request.method === "GET" && url.pathname === "/bookmarks") {
    sendJson(response, 200, { items: bookmarks });
    return;
  }

  sendJson(response, 404, { error: "Route not found" });
});

server.listen(4301, "localhost", () => {
  console.log("Bookmarks API listening at http://localhost:4301/bookmarks");
});
