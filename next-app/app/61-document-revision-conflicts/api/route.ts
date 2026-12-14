const initial = { revision: 1, text: "Schedule the workshop for June." };

export function GET() {
  return Response.json(initial, { headers: { "Cache-Control": "no-store" } });
}

export function PUT() {
  return Response.json({ error: "Write not implemented" }, { status: 501 });
}
