const initial = { revision: 0, questions: [] };

export function GET() {
  return Response.json(initial, { headers: { "Cache-Control": "no-store" } });
}

export function POST() {
  return Response.json({ error: "Write not implemented" }, { status: 501 });
}
