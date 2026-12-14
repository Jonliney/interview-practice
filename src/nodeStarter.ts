import { createServer, type IncomingMessage, type ServerResponse } from "node:http";

export async function runCli(run: (args: string[]) => unknown) {
  try {
    const result = await run(process.argv.slice(2));
    console.log(JSON.stringify(result));
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  }
}

export function sendJson(response: ServerResponse, status: number, body: unknown) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(body));
}

type Handler = (request: IncomingMessage, response: ServerResponse, url: URL) => void | Promise<void>;

export function startApi(port: number, handler: Handler) {
  const server = createServer(async (request, response) => {
    try {
      const url = new URL(request.url ?? "/", "http://localhost");
      await handler(request, response, url);
    } catch (error) {
      console.error(error);
      if (response.headersSent) {
        response.destroy();
      } else {
        sendJson(response, 500, { error: "Internal server error" });
      }
    }
  });

  server.listen(port, "localhost", () => console.log("Listening on http://localhost:" + port));
  return server;
}
