import { sendJson, startApi } from "../../src/nodeStarter.ts";

const counts = new Map<string, number>();

async function loadItem(key: string) {
  const load = (counts.get(key) ?? 0) + 1;
  counts.set(key, load);
  await new Promise((resolve) => setTimeout(resolve, key === "oak" ? 300 : 80));
  if (key === "flaky" && load === 1) throw new Error("Temporary catalogue failure");
  return { key, load };
}

startApi(4423, (request, response, url) => {
  if (request.method === "GET" && url.pathname === "/item") {
    const key = url.searchParams.get("key") ?? "oak";
    void loadItem(key).then(
      (item) => sendJson(response, 200, item),
      () => sendJson(response, 503, { error: "Catalogue unavailable" }),
    );
    return;
  }

  sendJson(response, 404, { error: "Route not found" });
});
